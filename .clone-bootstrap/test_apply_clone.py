"""Run against synthetic source trees; no network, credentials or Git writes."""
import os
from pathlib import Path
import runpy
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

BOOTSTRAP = Path(__file__).with_name("apply_clone.py").resolve()
LOCATIONS = BOOTSTRAP.with_name("locations-72.json")


def create_file(root, path, content):
    file = root / path
    file.parent.mkdir(parents=True, exist_ok=True)
    file.write_text(content, encoding="utf-8")


class BootstrapTest(unittest.TestCase):
    def setUp(self):
        fixture = tempfile.TemporaryDirectory()
        self.addCleanup(fixture.cleanup)
        folder = Path(fixture.name)
        source, recipe, self.target = (folder / name for name in ("source", "recipe", "target"))
        create_file(source, ".github/workflows/ci.yml", '''jobs:
      - name: Set up Node for mobile ordering logic tests
        uses: actions/setup-node@v4
        with:
          node-version: 22
      - name: Test mobile ordering logic
        run: node --experimental-strip-types --test mobile/test/logic.check.mjs
''')
        create_file(source, "src/config/brands.ts", '''const entry = {
    id: "dejeuner",
    domain: "dejeuner.ooeuf.ca",
};
const phone = "(450) 999-4999";
export const DEFAULT_BRAND_ID: BrandId = "ppp";
''')
        create_file(source, "src/config/delivery.ts", "const DELIVERY_FEE_CENTS = 500;\n")
        create_file(source, "src/lib/brand/__tests__/brands.test.ts", '''it("falls back to PPP for any other host", () => {
  expect(resolveBrandId("")).toBe("ppp");
  expect(resolveBrandId("evil.example.com")).toBe("ppp");
  expect(resolveBrandId("ooeuf.ca.evil.example.com")).toBe("ppp");
});
''')
        create_file(source, "src/routes/locations.index.tsx", '''import { canonicalUrl } from "@/config/site";
        <Section
          title={t("Former locations", "Anciens restaurants", "Antiguos locales")}
          status="closed"
          badgeClass="border-border text-muted-foreground"
        />
''')
        create_file(source, ".git", "fixture source worktree pointer\n")
        create_file(recipe, "Dockerfile", "# BMBD — image Docker\n# https://github.com/takatakca/BMBD.CA.git\n")
        create_file(recipe, ".dockerignore", "node_modules\n")
        create_file(self.target, ".git/HEAD", "ref: refs/heads/fixture\n")
        create_file(self.target, "README.md", "original README\n")
        create_file(self.target, "COMPANY-INFORMATION.md", "original company\n")
        create_file(self.target, "sentinel.txt", "original target\n")
        self.args = [
            str(BOOTSTRAP), "--src", str(source), "--bmbd", str(recipe), "--target", str(self.target),
            "--brand-id", "dejeuner", "--brand-name", "Déjeuner & Dinner", "--repo", "DEJETDINNER.CA",
            "--domain", "dejeunermontreal.ca", "--locations", str(LOCATIONS),
        ]

    def snapshot(self):
        return {str(p.relative_to(self.target)): p.read_bytes()
                for p in self.target.rglob("*") if p.is_file()}

    def test_check_only_validates_without_replacing_target(self):
        before = self.snapshot()
        result = subprocess.run([sys.executable, *self.args, "--check-only"], capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("target unchanged", result.stdout)
        self.assertEqual(self.snapshot(), before)

    def test_invalid_locations_leave_target_intact(self):
        before = self.snapshot()
        args = [*self.args[:-1], str(self.target / "missing-addresses.json")]
        result = subprocess.run([sys.executable, *args], capture_output=True, text=True)
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("FileNotFoundError", result.stderr)
        self.assertEqual(self.snapshot(), before)

    def test_failed_install_restores_saved_target(self):
        before = self.snapshot()
        rename = os.rename
        installed = 0

        def fail_install(src, dst):
            nonlocal installed
            if Path(src).parent.name.startswith(".clone-stage-"):
                installed += 1
                if installed == 2:
                    raise OSError("fixture publication failure")
            return rename(src, dst)

        with patch("sys.argv", self.args), patch("os.rename", side_effect=fail_install):
            with self.assertRaisesRegex(OSError, "fixture publication failure"):
                runpy.run_path(str(BOOTSTRAP), run_name="__main__")
        self.assertEqual(self.snapshot(), before)

    def test_success_preserves_repository_and_document_bytes(self):
        before = self.snapshot()
        result = subprocess.run([sys.executable, *self.args], capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        after = self.snapshot()
        for path in (".git/HEAD", "README.md", "COMPANY-INFORMATION.md"):
            self.assertEqual(after[path], before[path])
        self.assertNotIn("sentinel.txt", after)
        self.assertIn(b'domain: "dejeunermontreal.ca"', after["src/config/brands.ts"])
        self.assertEqual(after["src/data/locations-72.json"], LOCATIONS.read_bytes())


if __name__ == "__main__":
    unittest.main()
