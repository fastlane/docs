# XenoBox Integration

[XenoBox](https://docs.xenobox.dev/quickstart) runs GitHub Actions jobs on hosted Apple silicon Macs. The workflow, secrets and lanes stay in your repository. _fastlane_ is preinstalled on the Macs.

## Before the first job

XenoBox is a paid service for GitHub organizations. An organization owner installs the GitHub App and adds a card. Personal accounts are not supported, and there is no free trial. See [Pricing](https://docs.xenobox.dev/reference/pricing).

## Run a lane

Set up your `Gemfile` and lanes as in [GitHub Actions Integration](github.md), then change `runs-on` in the job that builds the app:

```yml
jobs:
  build:
    runs-on: xenobox-macos-latest
    timeout-minutes: 60
    steps:
      - uses: actions/checkout@v6
      - run: bundle install
      - run: bundle exec fastlane beta
        env:
          MATCH_PASSWORD: ${{ secrets.MATCH_PASSWORD }}
```

The job uses the Ruby that is already on the Mac. If your project has a `.ruby-version` file or needs another version, add `ruby/setup-ruby` before `bundle install`, as in [GitHub Actions Integration](github.md).

Each job starts on a new macOS virtual machine with an empty keychain. Call `setup_ci if ENV['CI']` in the lane before _match_. It creates a temporary keychain, and the certificate has to be installed in it in every job.

`timeout-minutes` stops a stuck job. Without it, a job can run for up to 360 minutes.

For App Store Connect API keys, the first certificate and TestFlight uploads, see [Apple signing and TestFlight](https://docs.xenobox.dev/apple-signing). For the installed macOS and Xcode versions, see [Hardware and Xcode versions](https://docs.xenobox.dev/reference/hardware).
