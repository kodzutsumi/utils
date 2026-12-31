// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createGroups, Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsImmutable,
  $AsNullSetting,
  $Else,
  $PickUseElse,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

type Settings = {
  null: $AsNullSetting;
  excludes: $AsImmutable;
  includes: $Else<string>;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  excludes: 'settings exclude $UseElse',
  includes: 'settings include $UseElse',
});

@TestFixture('$PickUseElse')
class _ {
  @settings.null
  @Should('be the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseElse<Settings['null']>, $Else>(IS_TRUE);
  }

  @settings.null
  @Should('be the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseElse<Settings['null'], true>, $Else<true>>(IS_TRUE);
  }

  @settings.excludes
  @Should('be the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseElse<Settings['excludes']>, $Else>(IS_TRUE);
  }

  @settings.excludes
  @Should('be the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseElse<Settings['excludes'], true>, $Else<true>>(
      IS_TRUE,
    );
  }

  @settings.includes
  @Should('be the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseElse<Settings['includes']>, $Else<string>>(IS_TRUE);
  }

  @settings.includes
  @Should('be the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseElse<Settings['includes'], true>, $Else<string>>(
      IS_TRUE,
    );
  }
}
