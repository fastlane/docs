<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/download_from_play_store.rb
-->

# download_from_play_store


Download metadata and binaries from Google Play (via _supply_)




> More information: https://docs.fastlane.tools/actions/download_from_play_store/


download_from_play_store ||
---|---
Supported platforms | android
Author | @janpio



## Example {#examples}

```ruby
download_from_play_store
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `package_name` | The package name of the application to use | SUPPLY_<wbr>PACKAGE_<wbr>NAME | [*](#parameters-legend-dynamic)
  `version_name` | Version name (used when uploading new apks/aabs) - defaults to 'versionName' in build.gradle or AndroidManifest.xml | SUPPLY_<wbr>VERSION_<wbr>NAME | [*](#parameters-legend-dynamic)
  `track` | The track of the application to use. The default available tracks are: production, beta, alpha, internal | SUPPLY_<wbr>TRACK | `production`
  `metadata_path` | Path to the directory containing the metadata files | SUPPLY_<wbr>METADATA_<wbr>PATH | [*](#parameters-legend-dynamic)
  `key` | **DEPRECATED!** Use `--json_key` instead - The p12 File used to authenticate with Google | SUPPLY_<wbr>KEY | [*](#parameters-legend-dynamic)
  `issuer` | **DEPRECATED!** Use `--json_key` instead - The issuer of the p12 file (email address of the service account) | SUPPLY_<wbr>ISSUER | [*](#parameters-legend-dynamic)
  `json_key` | The path to a Google credentials JSON file (Application Default, Workload Identity, or Service Account), used to authenticate with Google | SUPPLY_<wbr>JSON_<wbr>KEY | [*](#parameters-legend-dynamic)
  `json_key_data` | The raw content of a Google credentials JSON file (Application Default, Workload Identity, or Service Account), used to authenticate with Google | SUPPLY_<wbr>JSON_<wbr>KEY_<wbr>DATA | [*](#parameters-legend-dynamic)
  `root_url` | Root URL for the Google Play API. The provided URL will be used for API calls in place of https://www.googleapis.com/ | SUPPLY_<wbr>ROOT_<wbr>URL | 
  `timeout` | Timeout for read, open, and send (in seconds) | SUPPLY_<wbr>TIMEOUT | `300`

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action download_from_play_store
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run download_from_play_store
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run download_from_play_store parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/download_from_play_store.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
