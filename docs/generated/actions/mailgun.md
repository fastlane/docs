<!--
This file is auto-generated and will be re-generated every time the docs are updated.
To modify it, go to its source at https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/mailgun.rb
-->

# mailgun


Send a success/error message to an email group







mailgun ||
---|---
Supported platforms | ios, android, mac
Author | @thiagolioy



## Examples {#examples}

```ruby
mailgun(
  to: "fastlane@krausefx.com",
  success: true,
  message: "This is the mail's content"
)
```

```ruby
mailgun(
  postmaster: "MY_POSTMASTER",
  apikey: "MY_API_KEY",
  to: "DESTINATION_EMAIL",
  from: "EMAIL_FROM_NAME",
  reply_to: "EMAIL_REPLY_TO",
  success: true,
  message: "Mail Body",
  app_link: "http://www.myapplink.com",
  ci_build_link: "http://www.mycibuildlink.com",
  template_path: "HTML_TEMPLATE_PATH",
  custom_placeholders: {
    :var1 => 123,
    :var2 => "string"
  },
  attachment: "dirname/filename.ext"
)
```





## Parameters

Key | Description | Env Var(s) | Default
----|-------------|------------|--------
  `mailgun_sandbox_domain` | Mailgun sandbox domain postmaster for your mail. Please use postmaster instead | MAILGUN_<wbr>SANDBOX_<wbr>POSTMASTER | 
  `mailgun_sandbox_postmaster` | Mailgun sandbox domain postmaster for your mail. Please use postmaster instead | MAILGUN_<wbr>SANDBOX_<wbr>POSTMASTER | 
  `mailgun_apikey` | Mailgun apikey for your mail. Please use postmaster instead | MAILGUN_<wbr>APIKEY | 
  `postmaster` | Mailgun sandbox domain postmaster for your mail | MAILGUN_<wbr>SANDBOX_<wbr>POSTMASTER | 
  `apikey` | Mailgun apikey for your mail | MAILGUN_<wbr>APIKEY | 
  `to` | Destination of your mail | MAILGUN_<wbr>TO | 
  `from` | Mailgun sender name | MAILGUN_<wbr>FROM | `Mailgun Sandbox`
  `message` | Message of your mail | MAILGUN_<wbr>MESSAGE | 
  `subject` | Subject of your mail | MAILGUN_<wbr>SUBJECT | `fastlane build`
  `success` | Was this build successful? (true/false) | MAILGUN_<wbr>SUCCESS | `true`
  `app_link` | App Release link | MAILGUN_<wbr>APP_<wbr>LINK | 
  `ci_build_link` | CI Build Link | MAILGUN_<wbr>CI_<wbr>BUILD_<wbr>LINK | 
  `template_path` | Mail HTML template | MAILGUN_<wbr>TEMPLATE_<wbr>PATH | 
  `reply_to` | Mail Reply to | MAILGUN_<wbr>REPLY_<wbr>TO | 
  `attachment` | Mail Attachment filenames, either an array or just one string | MAILGUN_<wbr>ATTACHMENT | 
  `custom_placeholders` | Placeholders for template given as a hash | MAILGUN_<wbr>CUSTOM_<wbr>PLACEHOLDERS | `{}`

<em id="parameters-legend-dynamic">* = default value is dependent on the user's system</em>


<hr />



## Documentation

To show the documentation in your terminal, run
```no-highlight
fastlane action mailgun
```

<hr />

## CLI

It is recommended to add the above action into your `Fastfile`, however sometimes you might want to run one-offs. To do so, you can run the following command from your terminal

```no-highlight
fastlane run mailgun
```

To pass parameters, make use of the `:` symbol, for example

```no-highlight
fastlane run mailgun parameter1:"value1" parameter2:"value2"
```

It's important to note that the CLI supports primitive types like integers, floats, booleans, and strings. Arrays can be passed as a comma delimited string (e.g. `param:"1,2,3"`). Hashes are not currently supported.

It is recommended to add all _fastlane_ actions you use to your `Fastfile`.

<hr />

## Source code

This action, just like the rest of _fastlane_, is fully open source, <a href="https://github.com/fastlane/fastlane/blob/master/fastlane/lib/fastlane/actions/mailgun.rb" target="_blank">view the source code on GitHub</a>

<hr />

<a href="/actions/"><b>Back to actions</b></a>
