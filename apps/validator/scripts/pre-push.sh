#!/bin/bash

if [ -f ".skip-version-bump" ]; then
  rm -f .skip-version-bump
  exit 0
fi

CURRENT_BRANCH=$(git symbolic-ref --short HEAD)

if [ "$CURRENT_BRANCH" != "main" ]; then
  echo "Not pushing to the 'main' branch. Skipping version bump."
  exit 0
fi

echo "Select version bump for the validation app:" > /dev/tty
echo "1) Patch" > /dev/tty
echo "2) Minor" > /dev/tty
echo "3) Major" > /dev/tty
read -p "Enter choice [1-3]: " CHOICE < /dev/tty

case $CHOICE in
  1) VERSION_TYPE="patch" ;;
  2) VERSION_TYPE="minor" ;;
  3) VERSION_TYPE="major" ;;
  *)
    echo "Invalid choice. Aborting push." > /dev/tty
    exit 1
    ;;
esac

echo "Selected version bump: $VERSION_TYPE" > /dev/tty

cd apps/form
pnpm version $VERSION_TYPE --no-git-tag-version

REPO_ROOT=$(git rev-parse --show-toplevel)
cd "$REPO_ROOT"
git add pnpm-lock.yaml apps/form/package.json apps/form/package-lock.json

git status

echo "Creating a bump commit..."
git commit -m "chore: bump version ($VERSION_TYPE) for apps/form"
echo "Created a bump commit"
touch .skip-version-bump