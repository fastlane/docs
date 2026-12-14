<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/upload_to_testflight.rb
-->

# upload_to_testflight


Upload new binary to App Store Connect for TestFlight beta testing (via _pilot_)




<p align="center">
  <img src="/img/actions/PilotTextTransparentSmall.png" width="500">
</p>

###### The best way to manage your TestFlight testers and builds from your terminal

_pilot_ makes it easier to manage your app on Apple’s TestFlight. You can:

- Upload & distribute builds
- Add & remove testers
- Retrieve information about testers & devices
- Import/export all available testers

_pilot_ uses [spaceship.airforce](https://spaceship.airforce) to interact with App Store Connect 🚀

-------

<p align="center">
    <a href="#usage">Usage</a> &bull;
    <a href="#tips">Tips</a>
</p>

-------

<h5 align="center"><em>pilot</em> is part of <a href="https://fastlane.tools">fastlane</a>: The easiest way to automate beta deployments and releases for your iOS and Android apps.</h5>

# Usage

For all commands, you can either use an [API Key](#app-store-connect-api-key) or your [Apple ID](#apple-id).

### App Store Connect API Key

The App Store Connect API Key is the preferred authentication method (if you are able to use it).

- Uses official App Store Connect API
- No need for 2FA
- Better performance over Apple ID

Specify the API key using `--api_key_path ./path/to/api_key_info.json` or `--api_key "{\"key_id\": \"D83848D23\", \"issuer_id\": \"227b0bbf-ada8-458c-9d62-3d8022b7d07f\", \"key_filepath\": \"D83848D23.p8\"}"`

Go to [Using App Store Connect API](/app-store-connect-api) for information on obtaining an API key, the _fastlane_ `api_key_info.json` format, and other API key usage.

### Apple ID

Specify the Apple ID to use using `-u felix@krausefx.com`. If you execute _pilot_ in a project already using [_fastlane_](https://fastlane.tools) the username and app identifier will automatically be determined.

## Uploading builds

To upload a new build, just run

```no-highlight
fastlane pilot upload
```

This will automatically look for an `ipa` in your current directory and tries to fetch the login credentials from your [fastlane setup](https://fastlane.tools).

You'll be asked for any missing information. Additionally, you can pass all kinds of parameters:

```no-highlight
fastlane action pilot
```

You can pass a changelog using

```no-highlight
fastlane pilot upload --changelog "Something that is new here"
```

You can also skip the submission of the binary, which means, the `ipa` file will only be uploaded and not distributed to testers:

```no-highlight
fastlane pilot upload --skip_submission
```

_pilot_ does all kinds of magic for you:

- Automatically detects the bundle identifier from your `ipa` file
- Automatically fetch the AppID of your app based on the bundle identifier

_pilot_ uses [_spaceship_](https://spaceship.airforce) to submit the build metadata and the iTunes Transporter to upload the binary.

### Upload from Linux

To upload binaries from Linux:

- have the package file and the `AppStoreInfo.plist` file in the same location on disk (_check [fastlane gym](https://docs.fastlane.tools/actions/gym/) on how to make them_)
- make sure you have [Transporter on Linux](https://help.apple.com/itc/transporteruserguide/en.lproj/static.html) installed
- set the following environment variables:
    - `FASTLANE_ITUNES_TRANSPORTER_USE_SHELL_SCRIPT=true`
    - `FASTLANE_ITUNES_TRANSPORTER_PATH=/usr/local/itms` (_or the path where Transporter is installed_)

_Note: fastlane will temporarily save the upload credentials in `$HOME/.appstoreconnect/private_keys/`. Any other files in that directory will be deleted upon upload completion._

## List builds

To list all builds for specific application use

```no-highlight
fastlane pilot builds
```

The result lists all active builds and processing builds:

```no-highlight
+-----------+---------+----------+
|      Great App Builds          |
+-----------+---------+----------+
| Version # | Build # | Installs |
+-----------+---------+----------+
| 0.9.13    | 1       | 0        |
| 0.9.13    | 2       | 0        |
| 0.9.20    | 3       | 0        |
| 0.9.20    | 4       | 3        |
+-----------+---------+----------+
```

## Distribute a build

To distribute a build that is already uploaded, for example after it was uploaded with `skip_waiting_for_build_processing`, use

```no-highlight
fastlane pilot distribute --groups "Team 1,Team 2"
```

This distributes the most recently uploaded build. Use `--app_version` and `--build_number` to pick another one, and `--distribute_external` to distribute it to external testers. In a `Fastfile`, use `upload_to_testflight(distribute_only: true, groups: ["Team 1"])`.

## Managing beta testers

### List of Testers

This command will list all your testers, both internal and external.

```no-highlight
fastlane pilot list
```

The output will look like this:

```no-highlight
+--------+--------+--------------------------+-----------+
|                    Internal Testers                    |
+--------+--------+--------------------------+-----------+
| First  | Last   | Email                    | # Devices |
+--------+--------+--------------------------+-----------+
| Felix  | Krause | felix@krausefx.com       | 2         |
+--------+--------+--------------------------+-----------+

+-----------+---------+----------------------------+-----------+
|                       External Testers                       |
+-----------+---------+----------------------------+-----------+
| First     | Last    | Email                      | # Devices |
+-----------+---------+----------------------------+-----------+
| Max       | Manfred | email@email.com            | 0         |
| Detlef    | Müller  | detlef@krausefx.com        | 1         |
+-----------+---------+----------------------------+-----------+
```

### Add a new tester

To add a new tester to your App Store Connect account and to associate it to at least one testing group of your app, use the `pilot add` command. This will create a new tester (if necessary) or add an existing tester to the app to test.

```no-highlight
fastlane pilot add email@invite.com -g group-1,group-2
```

Additionally you can specify the app identifier (if necessary):

```no-highlight
fastlane pilot add email@email.com -a com.krausefx.app -g group-1,group-2
```

### Find a tester

To find a specific tester use

```no-highlight
fastlane pilot find felix@krausefx.com
```

The resulting output will look like this:

```no-highlight
+---------------------+---------------------+
|            felix@krausefx.com             |
+---------------------+---------------------+
| First name          | Felix               |
| Last name           | Krause              |
| Email               | felix@krausefx.com  |
| Latest Version      | 0.9.14 (23          |
| Latest Install Date | 03/28/15 19:00      |
| 2 Devices           | • iPhone 6, iOS 8.3 |
|                     | • iPhone 5, iOS 7.0 |
+---------------------+---------------------+
```

### Remove a tester

This command will remove beta tester from app (from all internal and external groups)

```no-highlight
fastlane pilot remove felix@krausefx.com
```

You can also use `groups` option to remove the tester from the groups specified:

```no-highlight
fastlane pilot remove felix@krausefx.com -g group-1,group-2
```

### Export testers

To export all external testers to a CSV file. Useful if you need to import tester info to another system or a new account.

```no-highlight
fastlane pilot export
```

### Import testers

Add external testers from a CSV file. Create a file (ex: `testers.csv`) and fill it with the following format:

```no-highlight
John,Appleseed,appleseed_john@mac.com,group-1;group-2
```

```no-highlight
fastlane pilot import
```

You can also specify the directory using

```no-highlight
fastlane pilot export -c ~/Desktop/testers.csv
fastlane pilot import -c ~/Desktop/testers.csv
```

# Tips

## Debug information

If you run into any issues you can use the `verbose` mode to get a more detailed output:

```no-highlight
fastlane pilot upload --verbose
```

## Firewall Issues

_pilot_ uses the iTunes [Transporter](https://help.apple.com/itc/transporteruserguide/#/apdATD1E1288-D1E1A1303-D1E1288A1126) to upload metadata and binaries. In case you are behind a firewall, you can specify a different transporter protocol from the command line using

```no-highlight
DELIVER_ITMSTRANSPORTER_ADDITIONAL_UPLOAD_PARAMETERS="-t DAV" pilot ...
```

If you are using _pilot_ via the [fastlane action](https://docs.fastlane.tools/actions#pilot), add the following to your `Fastfile`

```no-highlight
ENV["DELIVER_ITMSTRANSPORTER_ADDITIONAL_UPLOAD_PARAMETERS"] = "-t DAV"
pilot...
```

Note, however, that Apple recommends you don’t specify the `-t transport` and instead allow Transporter to use automatic transport discovery to determine the best transport mode for your packages. For this reason, if the `t` option is passed, we will raise a warning.

Also note that `-t` is not the only additional parameter that can be used. The string specified in the `DELIVER_ITMSTRANSPORTER_ADDITIONAL_UPLOAD_PARAMETERS` environment variable will be forwarded to Transporter. For all the available options, check [Apple's Transporter User Guide](https://help.apple.com/itc/transporteruserguide/#/apdATD1E1288-D1E1A1303-D1E1288A1126).

## Credentials Issues

If your password contains special characters, _pilot_ may throw a confusing error saying your "Your Apple ID or password was entered incorrectly". The easiest way to fix this error is to change your password to something that **does not** contains special characters.

## How is my password stored?

_pilot_ uses the [CredentialsManager](https://github.com/fastlane/fastlane/tree/master/credentials_manager) from _fastlane_.

## Provider Short Name
If you are on multiple App Store Connect teams, iTunes Transporter may need a provider short name to know where to upload your binary. _pilot_ will try to use the long name of the selected team to detect the provider short name. To override the detected value with an explicit one, use the `itc_provider` option.

## Provider Public ID
The provider public ID to be used with altool (--provider-public-id). This value will override the automatically detected provider value for altool uploads. Required after Xcode 26 when your account is associated with multiple providers and using username/app-password authentication.

## Use an Application Specific Password to upload

_pilot_/`upload_to_testflight` can use an [Application Specific Password via the `FASTLANE_APPLE_APPLICATION_SPECIFIC_PASSWORD` environment variable](https://docs.fastlane.tools/best-practices/continuous-integration/#application-specific-passwords) to upload a binary if both the `skip_waiting_for_build_processing` and `apple_id` options are set. (If any of those are not set, it will use the normal Apple login process that might require 2FA authentication.)

## Role for App Store Connect User
_pilot_/`upload_to_testflight` updates build information and testers after the build has finished processing. App Store Connect requires the  "App Manager" or "Admin" role for your Apple account to update this information. The "Developer" role will allow builds to be uploaded but _will not_ allow updating of build information and testers.

<hr />


upload_to_testflight ||
---|---
Supported platforms | ios, mac
Author | @KrauseFx



## Examples {#examples}

```ruby
upload_to_testflight
```

```ruby
testflight # alias for "upload_to_testflight"
```

```ruby
pilot # alias for "upload_to_testflight"
```

```ruby
upload_to_testflight(skip_submission: true) # to only upload the build
```

```ruby
upload_to_testflight(
  username: "felix@krausefx.com",
  app_identifier: "com.krausefx.app",
  itc_provider: "abcde12345" # pass a specific value to the iTMSTransporter -itc_provider option
)
```

```ruby
upload_to_testflight(
  beta_app_feedback_email: "email@email.com",
  beta_app_description: "This is a description of my app",
  demo_account_required: true,
  notify_external_testers: false,
  changelog: "This is my changelog of things that have changed in a log"
)
```

```ruby
upload_to_testflight(
  beta_app_review_info: {
    contact_email: "email@email.com",
    contact_first_name: "Connect",
    contact_last_name: "API",
    contact_phone: "5558675309",
    demo_account_name: "demo@email.com",
    demo_account_password: "connectapi",
    notes: "this is review note for the reviewer <3 thank you for reviewing"
  },
  localized_app_info: {
    "default": {
      feedback_email: "default@email.com",
      marketing_url: "https://example.com/marketing-default",
      privacy_policy_url: "https://example.com/privacy-default",
      description: "Default description",
    },
    "en-GB": {
      feedback_email: "en-gb@email.com",
      marketing_url: "https://example.com/marketing-en-gb",
      privacy_policy_url: "https://example.com/privacy-en-gb",
      description: "en-gb description",
    }
  },
  localized_build_info: {
    "default": {
      whats_new: "Default changelog",
    },
    "en-GB": {
      whats_new: "en-gb changelog",
    }
  }
)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `api_key_path` | Path to your App Store Connect API Key JSON file (https://docs.fastlane.tools/app-store-connect-api/#using-fastlane-api-key-json-file) | PILOT_<wbr>API_<wbr>KEY_<wbr>PATH,<br>APP_<wbr>STORE_<wbr>CONNECT_<wbr>API_<wbr>KEY_<wbr>PATH | 
  `api_key` | Your App Store Connect API Key information (https://docs.fastlane.tools/app-store-connect-api/#using-fastlane-api-key-hash-option) | PILOT_<wbr>API_<wbr>KEY,<br>APP_<wbr>STORE_<wbr>CONNECT_<wbr>API_<wbr>KEY | 
  `username` | Your Apple ID Username | PILOT_<wbr>USERNAME | [*](#parameters-legend-dynamic)
  `app_identifier` | The bundle identifier of the app to upload or manage testers (optional) | PILOT_<wbr>APP_<wbr>IDENTIFIER | [*](#parameters-legend-dynamic)
  `app_platform` | The platform to use (optional) | PILOT_<wbr>PLATFORM | 
  `apple_id` | Apple ID property in the App Information section in App Store Connect | PILOT_<wbr>APPLE_<wbr>ID | [*](#parameters-legend-dynamic)
  `ipa` | Path to the ipa file to upload | PILOT_<wbr>IPA | [*](#parameters-legend-dynamic)
  `pkg` | Path to your pkg file | PILOT_<wbr>PKG | [*](#parameters-legend-dynamic)
  `demo_account_required` | Do you need a demo account when Apple does review? | DEMO_<wbr>ACCOUNT_<wbr>REQUIRED | 
  `beta_app_review_info` | Beta app review information for contact info and demo account | PILOT_<wbr>BETA_<wbr>APP_<wbr>REVIEW_<wbr>INFO | 
  `localized_app_info` | Localized beta app test info for description, feedback email, marketing url, and privacy policy | PILOT_<wbr>LOCALIZED_<wbr>APP_<wbr>INFO | 
  `beta_app_description` | Provide the 'Beta App Description' when uploading a new build | PILOT_<wbr>BETA_<wbr>APP_<wbr>DESCRIPTION | 
  `beta_app_feedback_email` | Provide the beta app email when uploading a new build | PILOT_<wbr>BETA_<wbr>APP_<wbr>FEEDBACK | 
  `localized_build_info` | Localized beta app test info for what's new | PILOT_<wbr>LOCALIZED_<wbr>BUILD_<wbr>INFO | 
  `changelog` | Provide the 'What to Test' text when uploading a new build | PILOT_<wbr>CHANGELOG | 
  `skip_submission` | Skip the distributing action of pilot and only upload the ipa file | PILOT_<wbr>SKIP_<wbr>SUBMISSION | `false`
  `skip_waiting_for_build_processing` | If set to true, the `distribute_external` option won't work and no build will be distributed to testers. (You might want to use this option if you are using this action on CI and have to pay for 'minutes used' on your CI plan). If set to `true` and a changelog is provided, it will partially wait for the build to appear on AppStore Connect so the changelog can be set, and skip the remaining processing steps | PILOT_<wbr>SKIP_<wbr>WAITING_<wbr>FOR_<wbr>BUILD_<wbr>PROCESSING | `false`
  `update_build_info_on_upload` | **DEPRECATED!** Update build info immediately after validation. This is deprecated and will be removed in a future release. App Store Connect no longer supports setting build info until after build processing has completed, which is when build info is updated by default | PILOT_<wbr>UPDATE_<wbr>BUILD_<wbr>INFO_<wbr>ON_<wbr>UPLOAD | `false`
  `app_clip_invocations` | Add beta app clip invocations to your builds in TestFlight | PILOT_<wbr>APP_<wbr>CLIP_<wbr>INVOCATIONS | 
  `overwrite_app_clip_invocations` | Clear all previous beta app clip invocations before adding new ones | PILOT_<wbr>APP_<wbr>CLIPS_<wbr>OVERWRITE_<wbr>INVOCATIONS | `false`
  `routing_app_coverage_file` | Path to the routing app coverage file (`.geojson`) that is required for routing apps. It will be uploaded to the editable App Store version of the app | PILOT_<wbr>ROUTING_<wbr>APP_<wbr>COVERAGE_<wbr>FILE | 
  `distribute_only` | Distribute a previously uploaded build (equivalent to the `fastlane pilot distribute` command) | PILOT_<wbr>DISTRIBUTE_<wbr>ONLY | `false`
  `uses_non_exempt_encryption` | Provide the 'Uses Non-Exempt Encryption' for export compliance. This is used if there is 'ITSAppUsesNonExemptEncryption' is not set in the Info.plist | PILOT_<wbr>USES_<wbr>NON_<wbr>EXEMPT_<wbr>ENCRYPTION | `false`
  `distribute_external` | Should the build be distributed to external testers? If set to true, use of `groups` option is required | PILOT_<wbr>DISTRIBUTE_<wbr>EXTERNAL | `false`
  `notify_external_testers` | Should notify external testers? (Not setting a value will use App Store Connect's default which is to notify) | PILOT_<wbr>NOTIFY_<wbr>EXTERNAL_<wbr>TESTERS | 
  `app_version` | The version number of the application build to distribute. If the version number is not specified, then the most recent build uploaded to TestFlight will be distributed. If specified, the most recent build for the version number will be distributed | PILOT_<wbr>APP_<wbr>VERSION | 
  `build_number` | The build number of the application build to distribute. If the build number is not specified, the most recent build is distributed | PILOT_<wbr>BUILD_<wbr>NUMBER | 
  `expire_previous_builds` | Should expire previous builds? | PILOT_<wbr>EXPIRE_<wbr>PREVIOUS_<wbr>BUILDS | `false`
  `first_name` | The tester's first name | PILOT_<wbr>TESTER_<wbr>FIRST_<wbr>NAME | 
  `last_name` | The tester's last name | PILOT_<wbr>TESTER_<wbr>LAST_<wbr>NAME | 
  `email` | The tester's email | PILOT_<wbr>TESTER_<wbr>EMAIL | 
  `testers_file_path` | Path to a CSV file of testers | PILOT_<wbr>TESTERS_<wbr>FILE | `./testers.csv`
  `groups` | Groups, by name or id, to distribute the build to, or to add the tester to. E.g. `-g "Team 1","a06cf5b5-95a9-4beb-88c6-f22bd6b3f7a2"`. Required when `distribute_external` is true. A build still processing isn't distributed when `skip_waiting_for_build_processing` is used | PILOT_<wbr>GROUPS | 
  `team_id` | The ID of your App Store Connect team if you're in multiple teams | PILOT_<wbr>TEAM_<wbr>ID | [*](#parameters-legend-dynamic)
  `team_name` | The name of your App Store Connect team if you're in multiple teams | PILOT_<wbr>TEAM_<wbr>NAME | [*](#parameters-legend-dynamic)
  `dev_portal_team_id` | The short ID of your team in the developer portal, if you're in multiple teams. Different from your iTC team ID! | PILOT_<wbr>DEV_<wbr>PORTAL_<wbr>TEAM_<wbr>ID | [*](#parameters-legend-dynamic)
  `itc_provider` | The provider short name to be used with the iTMSTransporter to identify your team. This value will override the automatically detected provider short name. To get provider short name run `xcrun iTMSTransporter -m provider -u 'USERNAME' -p 'PASSWORD' -account_type itunes_connect -v off`. The short names of providers should be listed in the second column | PILOT_<wbr>ITC_<wbr>PROVIDER | 
  `provider_public_id` | The provider public ID to be used with altool (--provider-public-id). This value will override the automatically detected provider value for altool uploads. Required after Xcode 26 when your account is associated with multiple providers and using username/app-password authentication | PILOT_<wbr>PROVIDER_<wbr>PUBLIC_<wbr>ID | 
  `wait_processing_interval` | Interval in seconds to wait for App Store Connect processing | PILOT_<wbr>WAIT_<wbr>PROCESSING_<wbr>INTERVAL | `30`
  `wait_processing_timeout_duration` | Timeout duration in seconds to wait for App Store Connect processing. If set, after exceeding timeout duration, this will `force stop` to wait for App Store Connect processing and exit with exception | PILOT_<wbr>WAIT_<wbr>PROCESSING_<wbr>TIMEOUT_<wbr>DURATION | 
  `wait_for_uploaded_build` | **DEPRECATED!** No longer needed with the transition over to the App Store Connect API - Use version info from uploaded ipa file to determine what build to use for distribution. If set to false, latest processing or any latest build will be used | PILOT_<wbr>WAIT_<wbr>FOR_<wbr>UPLOADED_<wbr>BUILD | `false`
  `reject_build_waiting_for_review` | Expire previous if it's 'waiting for review' | PILOT_<wbr>REJECT_<wbr>PREVIOUS_<wbr>BUILD | `false`
  `submit_beta_review` | Send the build for a beta review | PILOT_<wbr>DISTRIBUTE_<wbr>EXTERNAL | `true`

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action upload_to_testflight
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run upload_to_testflight
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run upload_to_testflight parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/upload_to_testflight.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
