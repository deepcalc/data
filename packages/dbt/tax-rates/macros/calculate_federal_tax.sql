{% macro calculate_federal_tax(taxable_income, filing_status, tax_year) %}
{#
  Calculate federal income tax using progressive brackets.

  Usage:
    select {{ calculate_federal_tax('taxable_income', 'filing_status', 2026) }} as federal_tax
    from my_table
#}
(
  select sum(
    case
      when {{ taxable_income }} <= min_income then 0
      when {{ taxable_income }} > coalesce(max_income, {{ taxable_income }}) then
        (coalesce(max_income, min_income) - min_income + 1) * rate
      else
        ({{ taxable_income }} - min_income + 1) * rate
    end
  )
  from {{ ref('us_federal_brackets_' ~ tax_year) }}
  where filing_status = {{ filing_status }}
    and min_income < {{ taxable_income }}
)
{% endmacro %}
