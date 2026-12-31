// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createGroups, Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsExcluded,
  $AsNullSetting,
  $AsOptional,
  $AsRequired,
  $PickUseOptional,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

type Settings = {
  null: $AsNullSetting;
  excludes: $AsExcluded;
  includes: $AsOptional;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  excludes: 'settings exclude $UseOptional',
  includes: 'settings include $UseOptional',
});

@TestFixture('$PickUseOptional')
class _ {
  @settings.null
  @Should('be the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseOptional<Settings['null']>, $AsRequired>(IS_TRUE);
  }

  @settings.null
  @Should('be the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseOptional<Settings['null'], true>, $AsOptional>(
      IS_TRUE,
    );
  }

  @settings.excludes
  @Should('be the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseOptional<Settings['excludes']>, $AsRequired>(IS_TRUE);
  }

  @settings.excludes
  @Should('be the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseOptional<Settings['excludes'], true>, $AsOptional>(
      IS_TRUE,
    );
  }

  @settings.includes
  @Should('be the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseOptional<Settings['includes']>, $AsOptional>(IS_TRUE);
  }

  @settings.includes
  @Should('be the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseOptional<Settings['includes'], true>, $AsOptional>(
      IS_TRUE,
    );
  }
}
