<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/testfairy.rb
-->

# testfairy


Upload a new build to SauceLabs' TestFairy




> Upload a new build to [TestFairy](https://saucelabs.com/products/mobile-testing/app-betas).<br>You can retrieve your API key on [your settings page](https://app.testfairy.com/settings/access-key)<br>


testfairy ||
---|---
Supported platforms | ios, android
Author | @taka0125, @tcurdt, @vijaysharm, @cdm2012



## Examples {#examples}

```ruby
testfairy(
  api_key: "...",
  ipa: "./ipa_file.ipa",
  comment: "Build #{lane_context[SharedValues::BUILD_NUMBER]}",
)
```

```ruby
testfairy(
  api_key: "...",
  apk: "../build/app/outputs/apk/qa/release/app-qa-release.apk",
  comment: "Build #{lane_context[SharedValues::BUILD_NUMBER]}",
 )
```

```ruby
testfairy(
  api_key: "...",
  aab: lane_context[SharedValues::GRADLE_AAB_OUTPUT_PATH],
  comment: "Build #{lane_context[SharedValues::BUILD_NUMBER]}",
)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `api_key` | API Key for TestFairy | FL_<wbr>TESTFAIRY_<wbr>API_<wbr>KEY | 
  `ipa` | Path to your IPA file for iOS | TESTFAIRY_<wbr>IPA_<wbr>PATH | [*](#parameters-legend-dynamic)
  `apk` | Path to your APK file for Android | TESTFAIRY_<wbr>APK_<wbr>PATH | [*](#parameters-legend-dynamic)
  `aab` | Path to your AAB file for Android | TESTFAIRY_<wbr>AAB_<wbr>PATH | 
  `symbols_file` | Symbols mapping file | FL_<wbr>TESTFAIRY_<wbr>SYMBOLS_<wbr>FILE | [*](#parameters-legend-dynamic)
  `upload_url` | API URL for TestFairy | FL_<wbr>TESTFAIRY_<wbr>UPLOAD_<wbr>URL | `https://upload.testfairy.com`
  `testers_groups` | Array of tester groups to be notified | FL_<wbr>TESTFAIRY_<wbr>TESTERS_<wbr>GROUPS | `[]`
  `metrics` | Array of metrics to record (cpu,memory,network,phone_signal,gps,battery,mic,wifi) | FL_<wbr>TESTFAIRY_<wbr>METRICS | `[]`
  `comment` | Additional release notes for this upload. This text will be added to email notifications | FL_<wbr>TESTFAIRY_<wbr>COMMENT | `No comment provided`
  `auto_update` | Allows an easy upgrade of all users to the current version. To enable set to 'on' | FL_<wbr>TESTFAIRY_<wbr>AUTO_<wbr>UPDATE | `off`
  `notify` | Send email to testers | FL_<wbr>TESTFAIRY_<wbr>NOTIFY | `off`
  `options` | Array of options (shake,video_only_wifi,anonymous) | FL_<wbr>TESTFAIRY_<wbr>OPTIONS | `[]`
  `custom` | Array of custom options. Contact support for more information | FL_<wbr>TESTFAIRY_<wbr>CUSTOM | `''`
  `timeout` | Request timeout in seconds | FL_<wbr>TESTFAIRY_<wbr>TIMEOUT | 
  `tags` | Custom tags that can be used to organize your builds | FL_<wbr>TESTFAIRY_<wbr>TAGS | `[]`
  `folder_name` | Name of the dashboard folder that contains this app | FL_<wbr>TESTFAIRY_<wbr>FOLDER_<wbr>NAME | `''`
  `landing_page_mode` | Visibility of build landing after upload. Can be 'open' or 'closed' | FL_<wbr>TESTFAIRY_<wbr>LANDING_<wbr>PAGE_<wbr>MODE | `open`
  `upload_to_saucelabs` | Upload file directly to Sauce Labs. It can be 'on' or 'off' | FL_<wbr>TESTFAIRY_<wbr>UPLOAD_<wbr>TO_<wbr>SAUCELABS | `off`
  `platform` | Use if upload build is not iOS or Android. Contact support for more information | FL_<wbr>TESTFAIRY_<wbr>PLATFORM | `''`

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Lane Variables

Actions can communicate with each other using a shared hash `lane_context`, that can be accessed in other actions, plugins or your lanes: `lane_context[SharedValues:XYZ]`. The `testfairy` action generates the following Lane Variables:

SharedValue | Description 
------------|-------------
  `SharedValues::TESTFAIRY_BUILD_URL` | URL for the sessions of the newly uploaded build
  `SharedValues::TESTFAIRY_DOWNLOAD_URL` | URL directly to the newly uploaded build
  `SharedValues::TESTFAIRY_LANDING_PAGE` | URL of the build's landing page

To get more information check the [Lanes documentation](https://docs.fastlane.tools/advanced/lanes/#lane-context).
<hr />


## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action testfairy
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run testfairy
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run testfairy parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/testfairy.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
