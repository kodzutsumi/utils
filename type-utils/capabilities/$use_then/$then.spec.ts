// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  createGroups,
  createInputs,
  TestFixture,
  TestNames,
} from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $Then, $UseThen } from '@kz/type-utils/capabilities';

const IS_TRUE = true;
const IS_FALSE = false;

type Inputs = {
  unconstrained: $Then;
  constrained: $Then<string>;
  constrainedUnion: $Then<PropertyKey>;
};

const inputs = createInputs<Inputs>({
  unconstrained: '$Then',
  constrained: '$Then<string>',
  constrainedUnion: '$Then<PropertyKey>',
});

type Settings = {
  unconstrained: $UseThen;
  constrained: $UseThen<string>;
  constrainedUnion: $UseThen<PropertyKey>;
};

const settings = createGroups<Settings>({
  unconstrained: '$UseThen',
  constrained: '$UseThen<string>',
  constrainedUnion: '$UseThen<PropertyKey>',
});

@TestFixture('$Then')
class _ {
  @settings.constrained
  @inputs.unconstrained.Should('be $UseThen')
  [TestNames.new](): void {
    assertTypeIs<Inputs['unconstrained'], Settings['unconstrained']>(IS_TRUE);
  }

  @settings.unconstrained
  @inputs.unconstrained.Should('be assignable to $UseThen')
  [TestNames.new](): void {
    assertTypeHas<Inputs['unconstrained'], Settings['unconstrained']>(IS_TRUE);
  }

  @settings.constrained
  @inputs.constrained.Should('be $UseThen<string>')
  [TestNames.new](): void {
    assertTypeIs<Inputs['constrained'], Settings['constrained']>(IS_TRUE);
  }

  @settings.unconstrained
  @inputs.constrained.Should('be assignable to $UseThen')
  [TestNames.new](): void {
    assertTypeHas<Inputs['constrained'], Settings['unconstrained']>(IS_TRUE);
  }

  @settings.constrainedUnion
  @inputs.constrainedUnion.Should('be $UseThen<PropertyKey>')
  [TestNames.new](): void {
    assertTypeIs<$Then<PropertyKey>, Settings['constrainedUnion']>(IS_TRUE);
  }

  @settings.unconstrained
  @inputs.constrainedUnion.Should('be assignable to $UseThen')
  [TestNames.new](): void {
    assertTypeHas<$Then<PropertyKey>, Settings['unconstrained']>(IS_TRUE);
  }

  @settings.constrained
  @inputs.unconstrained.Should('be unassignable to $UseThen<string>')
  [TestNames.new](): void {
    assertTypeHas<Inputs['unconstrained'], Settings['constrained']>(IS_FALSE);
  }

  @settings.constrained
  @inputs.constrained.Should('be assignable to $UseThen<string>')
  [TestNames.new](): void {
    assertTypeHas<Inputs['constrained'], Settings['constrained']>(IS_TRUE);
  }

  @settings.constrained
  @inputs.constrainedUnion.Should('be unassignable to $UseThen<string>')
  [TestNames.new](): void {
    assertTypeHas<$Then<PropertyKey>, Settings['constrained']>(IS_FALSE);
  }

  @settings.constrainedUnion
  @inputs.unconstrained.Should('be unassignable to $UseThen<PropertyKey>')
  [TestNames.new](): void {
    assertTypeHas<Inputs['unconstrained'], Settings['constrainedUnion']>(
      IS_FALSE,
    );
  }

  @settings.constrainedUnion
  @inputs.constrained.Should('be assignable to $UseThen<PropertyKey>')
  [TestNames.new](): void {
    assertTypeHas<Inputs['constrained'], Settings['constrainedUnion']>(IS_TRUE);
  }

  @settings.constrainedUnion
  @inputs.constrainedUnion.Should('be assignable to $UseThen<PropertyKey>')
  [TestNames.new](): void {
    assertTypeHas<$Then<PropertyKey>, Settings['constrainedUnion']>(IS_TRUE);
  }
}
