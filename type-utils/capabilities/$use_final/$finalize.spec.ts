// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createGroups, Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsFalseFinal,
  $AsFinal,
  $AsRunoff,
  $AsTieFinal,
  $AsTrueFinal,
  $Finalize,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

type Settings = {
  asFinal: $AsFinal;
  asRunoff: $AsRunoff;
};

const settings = createGroups<Settings>({
  asFinal: 'settings use $AsFinal',
  asRunoff: 'settings use $AsRunoff',
});

@TestFixture('$Finalize')
class _ {
  @settings.asFinal
  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<true, Settings['asFinal']>, true>(IS_TRUE);
  }

  @settings.asFinal
  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<false, Settings['asFinal']>, false>(IS_TRUE);
  }

  @settings.asFinal
  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<boolean, Settings['asFinal']>, boolean>(IS_TRUE);
  }

  @settings.asFinal
  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<$AsTrueFinal, Settings['asFinal']>, true>(IS_TRUE);
  }

  @settings.asFinal
  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<$AsFalseFinal, Settings['asFinal']>, false>(IS_TRUE);
  }

  @settings.asFinal
  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<$AsTieFinal, Settings['asFinal']>, boolean>(IS_TRUE);
  }

  @settings.asRunoff
  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<true, Settings['asRunoff']>, true>(IS_TRUE);
  }

  @settings.asRunoff
  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<false, Settings['asRunoff']>, false>(IS_TRUE);
  }

  @settings.asRunoff
  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<boolean, Settings['asRunoff']>, boolean>(IS_TRUE);
  }

  @settings.asRunoff
  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<$AsTrueFinal, Settings['asRunoff']>, boolean>(
      IS_TRUE,
    );
  }

  @settings.asRunoff
  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<$AsFalseFinal, Settings['asRunoff']>, boolean>(
      IS_TRUE,
    );
  }

  @settings.asRunoff
  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<$Finalize<$AsTieFinal, Settings['asRunoff']>, boolean>(
      IS_TRUE,
    );
  }
}
