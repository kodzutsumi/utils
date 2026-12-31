// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createGroups, Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsExcluded,
  $AsFinal,
  $AsNullSetting,
  $AsRunoff,
  $PickUseFinal,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

type Settings = {
  null: $AsNullSetting;
  excludes: $AsExcluded;
  includes: $AsFinal;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  excludes: 'settings exclude $UseFinal',
  includes: 'settings include $UseFinal',
});

@TestFixture('$PickUseFinal')
class _ {
  @settings.null
  @Should('be the inferred default setting')
  [TestNames.new](): void {
    type $Settings = Settings['null'];

    assertTypeIs<$PickUseFinal<$Settings>, $AsRunoff>(IS_TRUE);
  }

  @settings.null
  @Should('be the provided default setting')
  [TestNames.new](): void {
    type $Settings = Settings['null'];

    assertTypeIs<$PickUseFinal<$Settings, true>, $AsFinal>(IS_TRUE);
  }

  @settings.excludes
  @Should('be the inferred default setting')
  [TestNames.new](): void {
    type $Settings = Settings['excludes'];

    assertTypeIs<$PickUseFinal<$Settings>, $AsRunoff>(IS_TRUE);
  }

  @settings.excludes
  @Should('be the provided default setting')
  [TestNames.new](): void {
    type $Settings = Settings['excludes'];

    assertTypeIs<$PickUseFinal<$Settings, true>, $AsFinal>(IS_TRUE);
  }

  @settings.includes
  @Should('be the returned setting')
  [TestNames.new](): void {
    type $Settings = Settings['includes'];

    assertTypeIs<$PickUseFinal<$Settings>, $AsFinal>(IS_TRUE);
  }

  @settings.includes
  @Should('be the returned setting')
  [TestNames.new](): void {
    type $Settings = Settings['includes'];

    assertTypeIs<$PickUseFinal<$Settings, true>, $AsFinal>(IS_TRUE);
  }
}
