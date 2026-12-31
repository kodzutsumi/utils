// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  createGroups,
  createInputs,
  TestFixture,
  TestNames,
} from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsCondition,
  $AsNullSetting,
  $ConditionOf,
  $Else,
  $PickUseCondition,
  $Then,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

type Inputs = {
  null: null;
  then: $Then<string>;
  else: $Else<number>;
  both: $Then<string> & $Else<number>;
};

const inputs = createInputs<Inputs>({
  null: 'settings are null',
  then: '$Then<string>',
  else: '$Else<number>',
  both: '$Then<string> & $Else<number>',
});

type Settings = {
  defaultInferred: $AsNullSetting;
  then: $Then<string>;
  else: $Else<number>;
  both: $Then<string> & $Else<number>;
};

const settings = createGroups<Settings>({
  defaultInferred: 'settings are empty',
  then: 'settings include $UseThen',
  else: 'settings include $UseElse',
  both: 'settings include both $UseThen and $UseElse',
});

@TestFixture('$PickUseCondition')
class _ {
  @settings.defaultInferred
  @inputs.null.Should('be $AsCondition')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['null'], Settings['defaultInferred']>,
      $AsCondition
    >(IS_TRUE);
  }

  @settings.defaultInferred
  @inputs.then.Should('be $ConditionOf<string, false>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['then']>,
      $ConditionOf<string, false>
    >(IS_TRUE);
  }

  @settings.defaultInferred
  @inputs.else.Should('be $ConditionOf<true, number>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['else'], Settings['defaultInferred']>,
      $ConditionOf<true, number>
    >(
      IS_TRUE,
    );
  }

  @settings.defaultInferred
  @inputs.both.Should('be $ConditionOf<string, number>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['both'], Settings['defaultInferred']>,
      $ConditionOf<string, number>
    >(IS_TRUE);
  }

  @settings.then
  @inputs.null.Should('be $ConditionOf<string, false>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['null'], Settings['then']>,
      $ConditionOf<string, false>
    >(IS_TRUE);
  }

  @settings.then
  @inputs.then.Should('be $ConditionOf<string, false>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['then'], Settings['then']>,
      $ConditionOf<string, false>
    >(IS_TRUE);
  }

  @settings.then
  @inputs.else.Should('be $ConditionOf<string, number>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['else'], Settings['then']>,
      $ConditionOf<string, number>
    >(IS_TRUE);
  }

  @settings.then
  @inputs.both.Should('be $ConditionOf<string, number>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['both'], Settings['then']>,
      $ConditionOf<string, number>
    >(IS_TRUE);
  }

  @settings.else
  @inputs.null.Should('be $ConditionOf<true, number>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['null'], Settings['else']>,
      $ConditionOf<true, number>
    >(IS_TRUE);
  }

  @settings.else
  @inputs.then.Should('be $ConditionOf<string, false>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['then'], Settings['else']>,
      $ConditionOf<string, number>
    >(IS_TRUE);
  }

  @settings.else
  @inputs.else.Should('be $ConditionOf<true, number>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['else'], Settings['else']>,
      $ConditionOf<true, number>
    >(IS_TRUE);
  }

  @settings.else
  @inputs.both.Should('be $ConditionOf<string, number>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['both'], Settings['else']>,
      $ConditionOf<string, number>
    >(IS_TRUE);
  }

  @settings.both
  @inputs.null.Should('be $ConditionOf<string, number>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['null'], Settings['both']>,
      $ConditionOf<string, number>
    >(IS_TRUE);
  }

  @settings.both
  @inputs.then.Should('be $ConditionOf<string, false>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['then'], Settings['both']>,
      $ConditionOf<string, number>
    >(IS_TRUE);
  }

  @settings.both
  @inputs.else.Should('be $ConditionOf<string, number>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['else'], Settings['both']>,
      $ConditionOf<string, number>
    >(IS_TRUE);
  }

  @settings.both
  @inputs.both.Should('be $ConditionOf<string, number>')
  [TestNames.new](): void {
    assertTypeIs<
      $PickUseCondition<Inputs['both'], Settings['both']>,
      $ConditionOf<string, number>
    >(IS_TRUE);
  }
}
