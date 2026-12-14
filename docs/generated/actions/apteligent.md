<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/apteligent.rb
-->

# apteligent


Upload dSYM file to [Apteligent (Crittercism)](http://www.apteligent.com/)

> VMware stopped selling Apteligent to new customers on February 4, 2019, and announced moving its capabilities to VMware Workspace ONE Intelligence.<br>See [Apteligent moving to Workspace ONE Intelligence](https://vcdx181.com/2019/01/20/apteligent-moving-to-workspace-one-intelligence/).





apteligent ||
---|---
Supported platforms | ios
Author | @Mo7amedFouad



## Example {#examples}

```ruby
apteligent(
  app_id: "...",
  api_key: "..."
)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `dsym` | dSYM.zip file to upload to Apteligent | FL_<wbr>APTELIGENT_<wbr>FILE | 
  `app_id` | Apteligent App ID key e.g. 569f5c87cb99e10e00c7xxxx | FL_<wbr>APTELIGENT_<wbr>APP_<wbr>ID | 
  `api_key` | Apteligent App API key e.g. IXPQIi8yCbHaLliqzRoo065tH0lxxxxx | FL_<wbr>APTELIGENT_<wbr>API_<wbr>KEY | 

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action apteligent
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run apteligent
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run apteligent parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/apteligent.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
