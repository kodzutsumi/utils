// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createGroups, Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsDeep,
  $AsExcluded,
  $AsNullSetting,
  $AsShallow,
  $PickUseDepth,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

type Settings = {
  null: $AsNullSetting;
  excludes: $AsExcluded;
  includes: $AsDeep;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  excludes: 'settings exclude $UseDepth',
  includes: 'settings include $UseDepth',
});

@TestFixture('$PickUseDepth')
class _ {
  @settings.null
  @Should('be the inferred default setting')
  [TestNames.new](): void {
    type $Settings = Settings['null'];

    assertTypeIs<$PickUseDepth<$Settings>, $AsShallow>(IS_TRUE);
  }

  @settings.null
  @Should('be the provided default setting')
  [TestNames.new](): void {
    type $Settings = Settings['null'];

    assertTypeIs<$PickUseDepth<$Settings, true>, $AsDeep>(IS_TRUE);
  }

  @settings.excludes
  @Should('be the inferred default setting')
  [TestNames.new](): void {
    type $Settings = Settings['excludes'];

    assertTypeIs<$PickUseDepth<$Settings>, $AsShallow>(IS_TRUE);
  }

  @settings.excludes
  @Should('be the provided default setting')
  [TestNames.new](): void {
    type $Settings = Settings['excludes'];

    assertTypeIs<$PickUseDepth<$Settings, true>, $AsDeep>(IS_TRUE);
  }

  @settings.includes
  @Should('be the returned setting')
  [TestNames.new](): void {
    type $Settings = Settings['includes'];

    assertTypeIs<$PickUseDepth<$Settings>, $AsDeep>(IS_TRUE);
  }

  @settings.includes
  @Should('be the returned setting')
  [TestNames.new](): void {
    type $Settings = Settings['includes'];

    assertTypeIs<$PickUseDepth<$Settings, true>, $AsDeep>(IS_TRUE);
  }
}
