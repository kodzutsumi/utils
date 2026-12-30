// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createGroups, Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsDistributed,
  $AsExcluded,
  $AsNullSetting,
  $AsUnified,
  $PickUseDistributed,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

type Settings = {
  null: $AsNullSetting;
  excludes: $AsExcluded;
  includes: $AsDistributed;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  excludes: 'settings exclude $UseDistributed',
  includes: 'settings include $UseDistributed',
});

@TestFixture('$PickUseDistributed')
class _ {
  @settings.null
  @Should('be the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseDistributed<Settings['null']>, $AsUnified>(IS_TRUE);
  }

  @settings.null
  @Should('be the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseDistributed<Settings['null'], true>, $AsDistributed>(
      IS_TRUE,
    );
  }

  @settings.excludes
  @Should('be the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseDistributed<Settings['excludes']>, $AsUnified>(
      IS_TRUE,
    );
  }

  @settings.excludes
  @Should('be the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseDistributed<Settings['excludes'], true>,
      $AsDistributed
    >(
      IS_TRUE,
    );
  }

  @settings.includes
  @Should('be the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseDistributed<Settings['includes']>, $AsDistributed>(
      IS_TRUE,
    );
  }

  @settings.includes
  @Should('be the returned setting')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseDistributed<Settings['includes'], true>,
      $AsDistributed
    >(
      IS_TRUE,
    );
  }
}
