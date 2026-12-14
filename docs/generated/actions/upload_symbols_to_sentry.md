<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/upload_symbols_to_sentry.rb
-->

# upload_symbols_to_sentry


Upload dSYM symbolication files to Sentry

> Please use the `sentry` plugin instead.<br>Install using `fastlane add_plugin sentry`.<br>Replace `upload_symbols_to_sentry(...)` with `sentry_upload_dsym(...)`.


> This action allows you to upload symbolication files to Sentry. It's extra useful if you use it to download the latest dSYM files from Apple when you use Bitcode.


upload_symbols_to_sentry ||
---|---
Supported platforms | ios
Author | @joshdholtz
Returns | The uploaded dSYM path(s)



## Example {#examples}

```ruby
upload_symbols_to_sentry(
  auth_token: "...",
  org_slug: "...",
  project_slug: "...",
  dsym_path: "./App.dSYM.zip"
)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `api_host` | API host url for Sentry | SENTRY_<wbr>HOST | `https://app.getsentry.com/api/0`
  `api_key` | API key for Sentry | SENTRY_<wbr>API_<wbr>KEY | 
  `auth_token` | Authentication token for Sentry | SENTRY_<wbr>AUTH_<wbr>TOKEN | 
  `org_slug` | Organization slug for Sentry project | SENTRY_<wbr>ORG_<wbr>SLUG | 
  `project_slug` | Project slug for Sentry | SENTRY_<wbr>PROJECT_<wbr>SLUG | 
  `dsym_path` | Path to your symbols file. For iOS and Mac provide path to app.dSYM.zip | SENTRY_<wbr>DSYM_<wbr>PATH | [*](#parameters-legend-dynamic)
  `dsym_paths` | Path to an array of your symbols file. For iOS and Mac provide path to app.dSYM.zip | SENTRY_<wbr>DSYM_<wbr>PATHS | [*](#parameters-legend-dynamic)

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action upload_symbols_to_sentry
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run upload_symbols_to_sentry
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run upload_symbols_to_sentry parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/upload_symbols_to_sentry.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
