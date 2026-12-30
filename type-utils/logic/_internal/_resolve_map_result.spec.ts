// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsFalseFinal,
  $AsTieFinal,
  $AsTrueFinal,
} from '@kz/type-utils/capabilities';

import type { _ResolveMapResult } from './_resolve_map_result.ts';

type Map = {
  'true-true': true;
  'true-false': false;
  'false-true': $AsTieFinal;
  'false-false': true;
  'boolean-boolean': $AsFalseFinal;
  'boolean-true': boolean;
  'boolean-false': true;
  'true-boolean': false;
  'false-boolean': $AsTrueFinal;
};

const IS_TRUE = true;

@TestFixture('_ResolveMapResult')
class _ {
  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_ResolveMapResult<Map, true, true>, true>(IS_TRUE);
  }

  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_ResolveMapResult<Map, true, false>, false>(IS_TRUE);
  }

  @Should('be $AsTieFinal')
  [TestNames.new](): void {
    assertTypeIs<_ResolveMapResult<Map, false, true>, $AsTieFinal>(IS_TRUE);
  }

  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_ResolveMapResult<Map, false, false>, true>(IS_TRUE);
  }

  @Should('be $AsFalseFinal')
  [TestNames.new](): void {
    assertTypeIs<_ResolveMapResult<Map, boolean, boolean>, $AsFalseFinal>(
      IS_TRUE,
    );
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_ResolveMapResult<Map, boolean, true>, boolean>(IS_TRUE);
  }

  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_ResolveMapResult<Map, boolean, false>, true>(IS_TRUE);
  }

  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_ResolveMapResult<Map, true, boolean>, false>(IS_TRUE);
  }

  @Should('be $AsTrueFinal')
  [TestNames.new](): void {
    assertTypeIs<_ResolveMapResult<Map, false, boolean>, $AsTrueFinal>(IS_TRUE);
  }
}
