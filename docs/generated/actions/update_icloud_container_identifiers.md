<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/update_icloud_container_identifiers.rb
-->

# update_icloud_container_identifiers


This action changes the iCloud container identifiers in the entitlements file




> Updates the iCloud Container Identifiers in the given Entitlements file, so you can use different iCloud containers for different builds like Adhoc, App Store, etc.


update_icloud_container_identifiers ||
---|---
Supported platforms | ios
Author | @JamesKuang



## Example {#examples}

```ruby
update_icloud_container_identifiers(
  entitlements_file: "/path/to/entitlements_file.entitlements",
  icloud_container_identifiers: ["iCloud.com.companyname.appname"]
)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `entitlements_file` | The path to the entitlement file which contains the iCloud container identifiers | FL_<wbr>UPDATE_<wbr>ICLOUD_<wbr>CONTAINER_<wbr>IDENTIFIERS_<wbr>ENTITLEMENTS_<wbr>FILE_<wbr>PATH | 
  `icloud_container_identifiers` | An Array of unique identifiers for the iCloud containers. Eg. ['iCloud.com.test.testapp'] | FL_<wbr>UPDATE_<wbr>ICLOUD_<wbr>CONTAINER_<wbr>IDENTIFIERS_<wbr>IDENTIFIERS | 

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Lane Variables

Actions can communicate with each other using a shared hash `lane_context`, that can be accessed in other actions, plugins or your lanes: `lane_context[SharedValues:XYZ]`. The `update_icloud_container_identifiers` action generates the following Lane Variables:

SharedValue | Description 
------------|-------------
  `SharedValues::UPDATE_ICLOUD_CONTAINER_IDENTIFIERS` | The new iCloud Container Identifiers

To get more information check the [Lanes documentation](https://docs.fastlane.tools/advanced/lanes/#lane-context).
<hr />


## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action update_icloud_container_identifiers
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run update_icloud_container_identifiers
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run update_icloud_container_identifiers parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/update_icloud_container_identifiers.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
