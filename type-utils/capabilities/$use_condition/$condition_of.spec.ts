// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createInputs, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type {
  $ConditionOf,
  $Else,
  $Then,
  $UseCondition,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

type Results = {
  default: $ConditionOf;
  then: $ConditionOf<string>;
  thenElse: $ConditionOf<string, number>;
};

const results = createInputs<Results>({
  default: [],
  then: ['ThenType'],
  thenElse: ['ThenType', 'ElseType'],
});

@TestFixture('$ConditionOf')
class _ {
  @results.default.Should('be $Then & $Else')
  [TestNames.new](): void {
    assertTypeIs<Results['default'], $Then & $Else>(IS_TRUE);
  }

  @results.default.Should('be assignable to $UseCondition')
  [TestNames.new](): void {
    assertTypeHas<Results['default'], $UseCondition>(IS_TRUE);
  }

  @results.then.Should('be $Then<string> & $Else')
  [TestNames.new](): void {
    assertTypeIs<Results['then'], $Then<string> & $Else>(IS_TRUE);
  }

  @results.then.Should('be assignable to $UseCondition')
  [TestNames.new](): void {
    assertTypeHas<Results['then'], $UseCondition>(IS_TRUE);
  }

  @results.thenElse.Should('be $Then<string> & $Else<number>')
  [TestNames.new](): void {
    assertTypeIs<Results['thenElse'], $Then<string> & $Else<number>>(
      IS_TRUE,
    );
  }

  @results.thenElse.Should('be assignable to $UseCondition')
  [TestNames.new](): void {
    assertTypeHas<Results['thenElse'], $UseCondition>(IS_TRUE);
  }
}
