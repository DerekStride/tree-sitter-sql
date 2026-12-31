import { comma_list, optional_parenthesis, paren_list, wrapped_in_parenthesis } from "./helpers.js";

export default {

  _column_list: $ => paren_list(alias($._column, $.column), true),

  _column: $ => choice(
    $.identifier,
    alias($._literal_string, $.literal),
  ),

  _key_value_pair: $ => seq(
    field('key',$.identifier),
    '=',
    field('value', alias($._literal_string, $.literal)),
  ),

  column_definitions: $ => seq(
    '(',
    comma_list($.column_definition, true),
    optional($.constraints),
    optional(','),
    ')',
  ),

  column_definition: $ => prec.left(seq(
    field('name', $._column),
    field('type', $._type),
    repeat($._column_constraint),
  )),

  _column_comment: $ => seq(
    $.keyword_comment,
    alias($._literal_string, $.literal)
  ),

  _column_constraint: $ => choice(
    prec.right(1, seq(
      $.keyword_references,
      $.object_reference,
      paren_list($.identifier, true),
      repeat(
        seq(
          $.keyword_on,
          choice($.keyword_delete, $.keyword_update),
          choice(
            seq($.keyword_no, $.keyword_action),
            $.keyword_restrict,
            $.keyword_cascade,
            seq(
              $.keyword_set,
              choice($.keyword_null, $.keyword_default),
                optional(paren_list($.identifier, true))
            ),
          ),
        ),
      ),
    )),
    prec.left(choice(
    choice(
      $.keyword_null,
      $._not_null,
    ),
    $._default_expression,
    seq($.keyword_on, $.keyword_update, $._current_timestamp),
    $._primary_key,
    $.keyword_auto_increment,
    seq(
      $.keyword_identity,
      optional(wrapped_in_parenthesis(seq(
        field('seed', $.literal),
        ',',
        field('increment', $.literal),
      ))),
    ),
    $.direction,
    $._column_comment,
    $._check_constraint,
    seq(
      optional(seq($.keyword_generated, $.keyword_always)),
      $.keyword_as,
      $._expression,
    ),
    choice(
      $.keyword_stored,
      $.keyword_virtual,
    ),
    $.keyword_unique
    )),
  ),

  _check_constraint: $ => seq(
    optional(
      seq(
        $.keyword_constraint,
        $.literal
      )
    ),
    $.keyword_check,
    wrapped_in_parenthesis($._expression)
  ),

  _default_expression: $ => seq(
    $.keyword_default,
    optional_parenthesis($._inner_default_expression),
  ),
  _current_timestamp: $ => prec.right(seq(
    $.keyword_current_timestamp,
    optional(wrapped_in_parenthesis(optional(alias($._natural_number, $.literal)))),
  )),
  _inner_default_expression: $ => choice(
      $.literal,
      $.list,
      $.cast,
      $.binary_expression,
      $.unary_expression,
      $.array,
      $.invocation,
      $._current_timestamp,
      alias($.implicit_cast, $.cast),
  ),

  constraints: $ => seq(
    ',',
    $.constraint,
    repeat(
      seq(',', $.constraint),
    ),
  ),

  constraint: $ => choice(
    $._constraint_literal,
    $._key_constraint,
    $._primary_key_constraint,
    $._check_constraint,
    $._exclude_constraint
  ),

  _constraint_literal: $ => seq(
    $.keyword_constraint,
    field('name', $.identifier),
    choice(
      seq(
        $._primary_key,
        $.ordered_columns,
      ),
      seq(
        $._check_constraint
      ),
      $._key_constraint,
      $._exclude_constraint,
    )
  ),

  _exclude_constraint: $ => seq(
    $.keyword_exclude,
    optional(seq(
      $.keyword_using,
      choice(
        $.keyword_btree,
        $.keyword_hash,
        $.keyword_gist,
        $.keyword_spgist,
        $.keyword_gin,
        $.keyword_brin,
        $.identifier,
      ),
    )),
    wrapped_in_parenthesis(comma_list($._exclude_element_with_operator, true)),
    optional($.where),
  ),

  _exclude_element_with_operator: $ => seq(
    $._exclude_element,
    $.keyword_with,
    field('operator', choice(
      $.op_other,
      '=',
      '<',
      '<=',
      '!=',
      '>=',
      '>',
      '<>',
    )),
  ),

  _exclude_element: $ => seq(
    choice(
      field('column', $._column),
      field('expression', wrapped_in_parenthesis($._expression)),
    ),
    optional(seq($.keyword_collate, $.identifier)),
    optional($._operator_class),
    optional($.direction),
    optional(seq(
      $.keyword_nulls,
      choice($.keyword_first, $.keyword_last),
    )),
  ),

  _primary_key_constraint: $ => seq(
    $._primary_key,
    $.ordered_columns,
  ),

  _key_constraint: $ => seq(
    choice(
      seq(
        $.keyword_unique,
        optional(
          choice(
            $.keyword_index,
            $.keyword_key,
            seq($.keyword_nulls, optional($.keyword_not), $.keyword_distinct),
          ),
        ),
      ),
      seq(optional($.keyword_foreign), $.keyword_key, optional($._if_not_exists)),
      $.keyword_index,
    ),
    optional(field('name', $.identifier)),
    $.ordered_columns,
    optional(
      seq(
        $.keyword_references,
        $.object_reference,
        paren_list($.identifier, true),
        repeat(
          seq(
            $.keyword_on,
            choice($.keyword_delete, $.keyword_update),
            choice(
              seq($.keyword_no, $.keyword_action),
              $.keyword_restrict,
              $.keyword_cascade,
              seq(
                $.keyword_set,
                choice($.keyword_null, $.keyword_default),
                  optional(paren_list($.identifier, true))
              ),
            ),
          ),
        ),
      ),
    ),
  ),

  ordered_columns: $ => paren_list(alias($.ordered_column, $.column), true),

  ordered_column: $ => seq(
    field('name', $._column),
    optional($.direction),
  ),

};
