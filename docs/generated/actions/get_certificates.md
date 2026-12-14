<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/get_certificates.rb
-->

# get_certificates


Create new iOS code signing certificates (via _cert_)




<p align="center">
  <img src="/img/actions/cert.png" width="250">
</p>

-------
<p align="center">
    <a href="#usage">Usage</a> &bull;
    <a href="#tips">Tips</a>
</p>

-------

<h5 align="center"><em>cert</em> is part of <a href="https://fastlane.tools">fastlane</a>: The easiest way to automate beta deployments and releases for your iOS and Android apps.</h5>

![/img/actions/cert.gif](/img/actions/cert.gif)

In the gif we used `cert && sigh`, which will first create an iOS code signing certificate and then a provisioning profile for your app if _cert_ succeeded.

# Usage

**Note**: It is recommended to use [_match_](/actions/match/) according to the [codesigning.guide](https://codesigning.guide) for generating and maintaining your certificates. Use _cert_ directly only if you want full control over what's going on and know more about codesigning.

```no-highlight
fastlane cert
```

This will check if any of the available signing certificates is installed on your local machine.

Only if a new certificate needs to be created, _cert_ will

- Create a new private key
- Create a new signing request
- Generate, downloads and installs the certificate
- Import all the generated files into your Keychain

_cert_ will never revoke your existing certificates. If you can't create any more certificates, _cert_ will raise an exception, which means, you have to revoke one of the existing certificates to make room for a new one.


You can pass your Apple ID:

```no-highlight
fastlane cert -u cert@krausefx.com
```

For a list of available commands run

```no-highlight
fastlane action cert
```

Keep in mind, there is no way for _cert_ to download existing certificates + private keys from the Apple Developer Portal, as the private key never leaves your computer.

## Revoke expired certificates

To make room for new certificates, revoke the expired ones:

```no-highlight
fastlane cert revoke_expired
```

It revokes expired certificates of the kind _cert_ would create, for example Apple Distribution, or Apple Development with `--development`. Use `--platform` or `--type` for other kinds. Certificates that haven't expired are kept.

## Environment Variables

Run `fastlane action cert` to get a list of all available environment variables.

## Use with [_sigh_](https://docs.fastlane.tools/actions/sigh/)

_cert_ becomes really interesting when used in [_fastlane_](https://fastlane.tools) in combination with [_sigh_](https://docs.fastlane.tools/actions/sigh/).

Update your `Fastfile` to contain the following code:

```ruby
lane :beta do
  cert
  sigh(force: true)
end
```

`force: true` will make sure to re-generate the provisioning profile on each run.
This will result in _sigh_ always using the correct signing certificate, which is installed on the local machine.


## How is my password stored?
_cert_ uses the [password manager](https://github.com/fastlane/fastlane/tree/master/credentials_manager) from _fastlane_. Take a look the [CredentialsManager README](https://github.com/fastlane/fastlane/blob/master/credentials_manager/README.md) for more information.

# Tips

## Use 'ProvisionQL' for advanced Quick Look in Finder

Install [ProvisionQL](https://github.com/ealeksandrov/ProvisionQL).

It will show you `mobileprovision` files like this:
![img/actions/QuickLookScreenshot-Provision.png](/img/actions/QuickLookScreenshot-Provision.png)

<hr />


get_certificates ||
---|---
Supported platforms | ios
Author | @KrauseFx



## Examples {#examples}

```ruby
get_certificates
```

```ruby
cert # alias for "get_certificates"
```

```ruby
get_certificates(
  development: true,
  username: "user@email.com"
)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `development` | Create a development certificate instead of a distribution one | CERT_<wbr>DEVELOPMENT | `false`
  `type` | Create specific certificate type (takes precedence over :development) | CERT_<wbr>TYPE | 
  `identifier` | The pass type ID (e.g. 'pass.com.example.mypass') for type 'pass_type_id', or the merchant ID (e.g. 'merchant.com.example') for type 'apple_pay'. Register it on the Developer Portal first | CERT_<wbr>IDENTIFIER | 
  `force` | Create a certificate even if an existing certificate exists | CERT_<wbr>FORCE | `false`
  `generate_apple_certs` | Create a certificate type for Xcode 11 and later (Apple Development or Apple Distribution) | CERT_<wbr>GENERATE_<wbr>APPLE_<wbr>CERTS | [*](#parameters-legend-dynamic)
  `api_key_path` | Path to your App Store Connect API Key JSON file (https://docs.fastlane.tools/app-store-connect-api/#using-fastlane-api-key-json-file) | CERT_<wbr>API_<wbr>KEY_<wbr>PATH,<br>DELIVER_<wbr>API_<wbr>KEY_<wbr>PATH,<br>APP_<wbr>STORE_<wbr>CONNECT_<wbr>API_<wbr>KEY_<wbr>PATH | 
  `api_key` | Your App Store Connect API Key information (https://docs.fastlane.tools/app-store-connect-api/#using-fastlane-api-key-hash-option) | CERT_<wbr>API_<wbr>KEY,<br>DELIVER_<wbr>API_<wbr>KEY,<br>APP_<wbr>STORE_<wbr>CONNECT_<wbr>API_<wbr>KEY | 
  `username` | Your Apple ID Username | CERT_<wbr>USERNAME | [*](#parameters-legend-dynamic)
  `team_id` | The ID of your Developer Portal team if you're in multiple teams | CERT_<wbr>TEAM_<wbr>ID | [*](#parameters-legend-dynamic)
  `team_name` | The name of your Developer Portal team if you're in multiple teams | CERT_<wbr>TEAM_<wbr>NAME | [*](#parameters-legend-dynamic)
  `filename` | The filename of certificate to store | CERT_<wbr>FILE_<wbr>NAME | 
  `output_path` | The path to a directory in which all certificates and private keys should be stored | CERT_<wbr>OUTPUT_<wbr>PATH | `.`
  `keychain_path` | Path to a custom keychain | CERT_<wbr>KEYCHAIN_<wbr>PATH | [*](#parameters-legend-dynamic)
  `keychain_password` | This might be required the first time you access certificates on a new mac. For the login/default keychain this is your macOS account password | CERT_<wbr>KEYCHAIN_<wbr>PASSWORD | 
  `skip_set_partition_list` | Skips setting the partition list (which can sometimes take a long time). Setting the partition list is usually needed to prevent Xcode from prompting to allow a cert to be used for signing | CERT_<wbr>SKIP_<wbr>SET_<wbr>PARTITION_<wbr>LIST | `false`
  `platform` | Set the provisioning profile's platform (ios, macos, tvos) | CERT_<wbr>PLATFORM | `ios`

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Lane Variables

Actions can communicate with each other using a shared hash `lane_context`, that can be accessed in other actions, plugins or your lanes: `lane_context[SharedValues:XYZ]`. The `get_certificates` action generates the following Lane Variables:

SharedValue | Description 
------------|-------------
  `SharedValues::CERT_FILE_PATH` | The path to the certificate
  `SharedValues::CERT_CERTIFICATE_ID` | The id of the certificate

To get more information check the [Lanes documentation](https://docs.fastlane.tools/advanced/lanes/#lane-context).
<hr />


## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action get_certificates
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run get_certificates
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run get_certificates parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/get_certificates.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
