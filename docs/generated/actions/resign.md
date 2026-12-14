<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/resign.rb
-->

# resign


Codesign an existing ipa file







resign ||
---|---
Supported platforms | ios
Author | @lmirosevic



## Examples {#examples}

```ruby
resign(
  ipa: "path/to/ipa", # can omit if using the `ipa` action
  signing_identity: "iPhone Distribution: Luka Mirosevic (0123456789)",
  provisioning_profile: "path/to/profile", # can omit if using the _sigh_ action
)
```

```ruby
# You may provide multiple provisioning profiles if the application contains nested
# applications or app extensions, which need their own provisioning profile.
# You can do so by passing an array of provisioning profile strings or a hash
# that associates provisioning profile values to bundle identifier keys.
resign(
  ipa: "path/to/ipa", # can omit if using the `ipa` action
  signing_identity: "iPhone Distribution: Luka Mirosevic (0123456789)",
  provisioning_profile: {
    "com.example.awesome-app" => "path/to/profile",
    "com.example.awesome-app.app-extension" => "path/to/app-extension/profile"
  }
)
```

```ruby
# Nested applications and app extensions can also get their own entitlements
resign(
  ipa: "path/to/ipa",
  signing_identity: "iPhone Distribution: Luka Mirosevic (0123456789)",
  provisioning_profile: {
    "com.example.awesome-app" => "path/to/profile",
    "com.example.awesome-app.app-extension" => "path/to/app-extension/profile"
  },
  entitlements: {
    "com.example.awesome-app" => "path/to/app.entitlements",
    "com.example.awesome-app.app-extension" => "path/to/app-extension.entitlements"
  }
)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `ipa` | Path to the ipa file to resign. Optional if you use the _gym_ or _xcodebuild_ action | FL_<wbr>RESIGN_<wbr>IPA | [*](#parameters-legend-dynamic)
  `signing_identity` | Code signing identity to use. e.g. `iPhone Distribution: Luka Mirosevic (0123456789)` | FL_<wbr>RESIGN_<wbr>SIGNING_<wbr>IDENTITY | 
  `entitlements` | Path to the entitlement file to use, e.g. `myApp/MyApp.entitlements`. A hash associating entitlement files to bundle identifiers gives nested applications and app extensions their own | FL_<wbr>RESIGN_<wbr>ENTITLEMENTS | 
  `provisioning_profile` | Path to your provisioning_profile. Optional if you use _sigh_ | FL_<wbr>RESIGN_<wbr>PROVISIONING_<wbr>PROFILE | [*](#parameters-legend-dynamic)
  `version` | Version number to force resigned ipa to use. Updates both `CFBundleShortVersionString` and `CFBundleVersion` values in `Info.plist`. Applies for main app and all nested apps or extensions | FL_<wbr>RESIGN_<wbr>VERSION | 
  `display_name` | Display name to force resigned ipa to use | FL_<wbr>DISPLAY_<wbr>NAME | 
  `short_version` | Short version string to force resigned ipa to use (`CFBundleShortVersionString`) | FL_<wbr>RESIGN_<wbr>SHORT_<wbr>VERSION | 
  `bundle_version` | Bundle version to force resigned ipa to use (`CFBundleVersion`) | FL_<wbr>RESIGN_<wbr>BUNDLE_<wbr>VERSION | 
  `bundle_id` | Set new bundle ID during resign (`CFBundleIdentifier`) | FL_<wbr>RESIGN_<wbr>BUNDLE_<wbr>ID | 
  `use_app_entitlements` | Extract app bundle codesigning entitlements and combine with entitlements from new provisioning profile | FL_<wbr>USE_<wbr>APP_<wbr>ENTITLEMENTS | 
  `keychain_path` | Provide a path to a keychain file that should be used by `/usr/bin/codesign` | FL_<wbr>RESIGN_<wbr>KEYCHAIN_<wbr>PATH | 
  `pagesize` | Page size in bytes passed to `/usr/bin/codesign --pagesize` (must be a power of two) | FL_<wbr>RESIGN_<wbr>PAGESIZE | 

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action resign
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run resign
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run resign parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/resign.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
