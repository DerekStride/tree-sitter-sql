export default {

  do_statement: $ => seq(
    $.keyword_do,
    optional($.function_language),
    seq(
      alias($._dollar_quoted_string_start_tag, $.dollar_quote),
      $.keyword_begin,
      repeat1(
        seq(
          $._function_body_statement,
          ';',
        ),
      ),
      $.keyword_end,
      optional(';'),
      alias($._dollar_quoted_string_end_tag, $.dollar_quote),
    ),
  ),

};