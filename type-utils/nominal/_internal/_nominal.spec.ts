// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createInputs, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { _Nominal } from './_nominal.ts';

const IS_TRUE = true;

type Results = {
  default: _Nominal;
  strict: _Nominal<unknown, PropertyKey, true>;
  typed: _Nominal<string>;
  named: _Nominal<unknown, 'Name'>;
  typedNamed: _Nominal<string, 'Name'>;
  typedStrict: _Nominal<string, PropertyKey, true>;
  namedStrict: _Nominal<unknown, 'Name', true>;
  typedNamedStrict: _Nominal<string, 'Name', true>;
};

const results = createInputs<Results>({
  default: '_Nominal',
  strict: '_Nominal<_, _, true>',
  typed: '_Nominal<string>',
  named: '_Nominal<_, Name>',
  typedNamed: '_Nominal<string, Name>',
  typedStrict: '_Nominal<string, _, true>',
  namedStrict: '_Nominal<_, Name, true>',
  typedNamedStrict: '_Nominal<string, Name, true>',
});

@TestFixture('_Nominal')
class _ {
  @results.default.Should('be optional unknown property keyed by PropertyKey')
  [TestNames.new](): void {
    assertTypeIs<Results['default'], { readonly [K in PropertyKey]?: unknown }>(
      IS_TRUE,
    );
  }

  @results.strict.Should('be required unknown property keyed by PropertyKey')
  [TestNames.new](): void {
    assertTypeIs<Results['strict'], { readonly [K in PropertyKey]: unknown }>(
      IS_TRUE,
    );
  }

  @results.typed.Should('be optional string property keyed by PropertyKey')
  [TestNames.new](): void {
    assertTypeIs<Results['typed'], { readonly [K in PropertyKey]?: string }>(
      IS_TRUE,
    );
  }

  @results.named.Should('be optional unknown property keyed by Name')
  [TestNames.new](): void {
    assertTypeIs<Results['named'], { readonly [K in 'Name']?: unknown }>(
      IS_TRUE,
    );
  }

  @results.typedNamed.Should('be optional string property keyed by Name')
  [TestNames.new](): void {
    assertTypeIs<Results['typedNamed'], { readonly [K in 'Name']?: string }>(
      IS_TRUE,
    );
  }

  @results.typedStrict.Should(
    'be required string property keyed by PropertyKey',
  )
  [TestNames.new](): void {
    assertTypeIs<
      Results['typedStrict'],
      { readonly [K in PropertyKey]: string }
    >(IS_TRUE);
  }

  @results.namedStrict.Should('be required unknown property keyed by Name')
  [TestNames.new](): void {
    assertTypeIs<Results['namedStrict'], { readonly [K in 'Name']: unknown }>(
      IS_TRUE,
    );
  }

  @results.typedNamedStrict.Should('be required string property keyed by Name')
  [TestNames.new](): void {
    assertTypeIs<
      Results['typedNamedStrict'],
      { readonly [K in 'Name']: string }
    >(IS_TRUE);
  }
}
