# Depot Integration

[Depot](https://depot.dev/docs/github-actions/overview) provides hosted macOS, Linux, and Windows runners for GitHub Actions. Your workflows stay in GitHub Actions, and each job picks a Depot runner with its `runs-on` label.

## Repository setup

1. Follow the [Depot quickstart](https://depot.dev/docs/github-actions/quickstart) to connect Depot to your GitHub organization. Depot runners only support repositories owned by an organization, not a personal account.
2. Set up your `Gemfile` and lanes as described in [GitHub Actions Integration](github.md).
3. Change `runs-on` to a Depot macOS label:

```yml
name: build-ios-app
on:
  push:
    branches:
      - 'master'
jobs:
  build:
    runs-on: depot-macos-26
    steps:
      - uses: actions/checkout@v6
      - uses: ruby/setup-ruby@v1
        with:
          ruby-version: 3.4
          bundler-cache: true
      - run: bundle exec fastlane beta
        env:
          MATCH_PASSWORD: ${{ secrets.MATCH_PASSWORD }}
```

Keep `setup_ci` in your lane, as on any other GitHub Actions runner. It creates the temporary keychain that _match_ needs.

## Choosing a runner

The available macOS labels are `depot-macos-15`, `depot-macos-26`, and `depot-macos-27`. They run on Apple silicon, and their preinstalled software, including Xcode, follows GitHub's own runner images. See [macOS runners](https://depot.dev/docs/github-actions/runner-types#macos-runners) for sizes and the software list for each label.
