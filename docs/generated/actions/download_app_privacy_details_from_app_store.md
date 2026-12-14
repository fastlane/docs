<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/download_app_privacy_details_from_app_store.rb
-->

# download_app_privacy_details_from_app_store


Download App Privacy Details from an app in App Store Connect




> Download App Privacy Details from an app in App Store Connect. For more detail information, view https://docs.fastlane.tools/uploading-app-privacy-details


download_app_privacy_details_from_app_store ||
---|---
Supported platforms | ios, mac
Author | @igor-makarov



## Examples {#examples}

```ruby
download_app_privacy_details_from_app_store(
  username: "your@email.com",
  team_name: "Your Team",
  app_identifier: "com.your.bundle"
)
```

```ruby
download_app_privacy_details_from_app_store(
  username: "your@email.com",
  team_name: "Your Team",
  app_identifier: "com.your.bundle",
  output_json_path: "fastlane/app_data_usages.json"
)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `username` | Your Apple ID Username for App Store Connect | FASTLANE_<wbr>USER | [*](#parameters-legend-dynamic)
  `app_identifier` | The bundle identifier of your app | DOWNLOAD_<wbr>APP_<wbr>PRIVACY_<wbr>DETAILS_<wbr>FROM_<wbr>APP_<wbr>STORE_<wbr>APP_<wbr>IDENTIFIER,<br>UPLOAD_<wbr>APP_<wbr>PRIVACY_<wbr>DETAILS_<wbr>TO_<wbr>APP_<wbr>STORE_<wbr>APP_<wbr>IDENTIFIER | [*](#parameters-legend-dynamic)
  `team_id` | The ID of your App Store Connect team if you're in multiple teams | FASTLANE_<wbr>ITC_<wbr>TEAM_<wbr>ID | [*](#parameters-legend-dynamic)
  `team_name` | The name of your App Store Connect team if you're in multiple teams | FASTLANE_<wbr>ITC_<wbr>TEAM_<wbr>NAME | [*](#parameters-legend-dynamic)
  `output_json_path` | Path to write the downloaded app usage data JSON file to | DOWNLOAD_<wbr>APP_<wbr>PRIVACY_<wbr>DETAILS_<wbr>FROM_<wbr>APP_<wbr>STORE_<wbr>OUTPUT_<wbr>JSON_<wbr>PATH,<br>UPLOAD_<wbr>APP_<wbr>PRIVACY_<wbr>DETAILS_<wbr>TO_<wbr>APP_<wbr>STORE_<wbr>OUTPUT_<wbr>JSON_<wbr>PATH | `./fastlane/app_privacy_details.json`

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action download_app_privacy_details_from_app_store
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run download_app_privacy_details_from_app_store
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run download_app_privacy_details_from_app_store parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/download_app_privacy_details_from_app_store.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
