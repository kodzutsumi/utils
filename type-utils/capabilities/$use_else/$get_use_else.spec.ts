// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createGroups, Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsImmutable,
  $Else,
  $GetUseElse,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

type Settings = {
  null: null;
  excludes: $AsImmutable;
  includes: $Else<number>;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  excludes: 'settings exclude $UseElse',
  includes: 'settings include $UseElse',
});

@TestFixture('$GetUseElse')
class _ {
  @settings.null
  @Should('be unknown')
  [TestNames.new](): void {
    assertTypeIs<$GetUseElse<Settings['null']>, unknown>(IS_TRUE);
  }

  @settings.null
  @Should('be true')
  [TestNames.new](): void {
    type $Settings = Settings['null'];

    assertTypeIs<$GetUseElse<$Settings, true>, true>(IS_TRUE);
  }

  @settings.excludes
  @Should('be unknown')
  [TestNames.new](): void {
    assertTypeIs<$GetUseElse<Settings['excludes']>, unknown>(IS_TRUE);
  }

  @settings.excludes
  @Should('be true')
  [TestNames.new](): void {
    type $Settings = Settings['excludes'];

    assertTypeIs<$GetUseElse<$Settings, true>, true>(IS_TRUE);
  }

  @settings.includes
  @Should('be number')
  [TestNames.new](): void {
    assertTypeIs<$GetUseElse<Settings['includes']>, number>(IS_TRUE);
  }

  @settings.includes
  @Should('be number')
  [TestNames.new](): void {
    assertTypeIs<$GetUseElse<Settings['includes'], number>, number>(IS_TRUE);
  }
}
