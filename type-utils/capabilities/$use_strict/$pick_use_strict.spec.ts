// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createGroups, Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsExcluded,
  $AsLoose,
  $AsNullSetting,
  $AsStrict,
  $PickUseStrict,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

type Settings = {
  null: $AsNullSetting;
  excludes: $AsExcluded;
  includes: $AsStrict;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  excludes: 'settings exclude $UseStrict',
  includes: 'settings include $UseStrict',
});

@TestFixture('$PickUseStrict')
class _ {
  @settings.null
  @Should('be the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseStrict<Settings['null']>, $AsLoose>(IS_TRUE);
  }

  @settings.null
  @Should('be the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseStrict<Settings['null'], true>, $AsStrict>(IS_TRUE);
  }

  @settings.excludes
  @Should('be the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseStrict<Settings['excludes']>, $AsLoose>(IS_TRUE);
  }

  @settings.excludes
  @Should('be the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseStrict<Settings['excludes'], true>, $AsStrict>(
      IS_TRUE,
    );
  }

  @settings.includes
  @Should('be the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseStrict<Settings['includes']>, $AsStrict>(IS_TRUE);
  }

  @settings.includes
  @Should('be the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseStrict<Settings['includes'], true>, $AsStrict>(
      IS_TRUE,
    );
  }
}
