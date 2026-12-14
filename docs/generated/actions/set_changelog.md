<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/set_changelog.rb
-->

# set_changelog


Set the changelog for all languages on App Store Connect




> This is useful if you have only one changelog for all languages.<br>You can store the changelog in `./fastlane/changelog.txt` and it will automatically get loaded from there. This integration is useful if you support e.g. 10 languages and want to use the same "What's new"-text for all languages.<br>Defining the version is optional. _fastlane_ will try to automatically detect it if you don't provide one.


set_changelog ||
---|---
Supported platforms | ios, mac
Author | @KrauseFx



## Examples {#examples}

```ruby
set_changelog(changelog: "Changelog for all Languages")
```

```ruby
set_changelog(app_identifier: "com.krausefx.app", version: "1.0", changelog: "Changelog for all Languages")
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `api_key_path` | Path to your App Store Connect API Key JSON file (https://docs.fastlane.tools/app-store-connect-api/#using-fastlane-api-key-json-file) | FL_<wbr>SET_<wbr>CHANGELOG_<wbr>API_<wbr>KEY_<wbr>PATH,<br>APP_<wbr>STORE_<wbr>CONNECT_<wbr>API_<wbr>KEY_<wbr>PATH | 
  `api_key` | Your App Store Connect API Key information (https://docs.fastlane.tools/app-store-connect-api/#using-fastlane-api-key-hash-option) | FL_<wbr>SET_<wbr>CHANGELOG_<wbr>API_<wbr>KEY,<br>APP_<wbr>STORE_<wbr>CONNECT_<wbr>API_<wbr>KEY | [*](#parameters-legend-dynamic)
  `app_identifier` | The bundle identifier of your app | FASTLANE_<wbr>APP_<wbr>IDENTIFIER | [*](#parameters-legend-dynamic)
  `username` | Your Apple ID Username | FASTLANE_<wbr>USERNAME | [*](#parameters-legend-dynamic)
  `version` | The version number to create/update | FL_<wbr>SET_<wbr>CHANGELOG_<wbr>VERSION | 
  `changelog` | Changelog text that should be uploaded to App Store Connect | FL_<wbr>SET_<wbr>CHANGELOG_<wbr>CHANGELOG | 
  `team_id` | The ID of your App Store Connect team if you're in multiple teams | FL_<wbr>SET_<wbr>CHANGELOG_<wbr>TEAM_<wbr>ID | [*](#parameters-legend-dynamic)
  `team_name` | The name of your App Store Connect team if you're in multiple teams | FL_<wbr>SET_<wbr>CHANGELOG_<wbr>TEAM_<wbr>NAME | [*](#parameters-legend-dynamic)
  `platform` | The platform of the app (ios, appletvos, xros, mac) | FL_<wbr>SET_<wbr>CHANGELOG_<wbr>PLATFORM | `ios`

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action set_changelog
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run set_changelog
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run set_changelog parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/set_changelog.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
