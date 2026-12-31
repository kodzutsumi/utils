// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createGroups, Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsExcluded,
  $AsForward,
  $AsNullSetting,
  $AsReversed,
  $PickUseReversed,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

type Settings = {
  null: $AsNullSetting;
  excludes: $AsExcluded;
  includes: $AsReversed;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  excludes: 'settings exclude $UseReversed',
  includes: 'settings include $UseReversed',
});

@TestFixture('$PickUseReversed')
class _ {
  @settings.null
  @Should('be the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseReversed<Settings['null']>, $AsForward>(IS_TRUE);
  }

  @settings.null
  @Should('be the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseReversed<Settings['null'], true>, $AsReversed>(
      IS_TRUE,
    );
  }

  @settings.excludes
  @Should('be the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseReversed<Settings['excludes']>, $AsForward>(IS_TRUE);
  }

  @settings.excludes
  @Should('be the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseReversed<Settings['excludes'], true>, $AsReversed>(
      IS_TRUE,
    );
  }

  @settings.includes
  @Should('be the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseReversed<Settings['includes']>, $AsReversed>(IS_TRUE);
  }

  @settings.includes
  @Should('be the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseReversed<Settings['includes'], true>, $AsReversed>(
      IS_TRUE,
    );
  }
}
