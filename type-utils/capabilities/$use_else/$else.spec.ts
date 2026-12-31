// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  createGroups,
  createInputs,
  TestFixture,
  TestNames,
} from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $Else, $UseElse } from '@kz/type-utils/capabilities';

const IS_TRUE = true;
const IS_FALSE = false;

type Inputs = {
  unconstrained: $Else;
  constrained: $Else<number>;
  constrainedUnion: $Else<PropertyKey>;
};

const inputs = createInputs<Inputs>({
  unconstrained: '$Else',
  constrained: '$Else<number>',
  constrainedUnion: '$Else<PropertyKey>',
});

type Settings = {
  unconstrained: $UseElse;
  constrained: $UseElse<number>;
  constrainedUnion: $UseElse<PropertyKey>;
};

const settings = createGroups<Settings>({
  unconstrained: '$UseElse',
  constrained: '$UseElse<number>',
  constrainedUnion: '$UseElse<PropertyKey>',
});

@TestFixture('$Else')
class _ {
  @settings.constrained
  @inputs.unconstrained.Should('be $UseElse')
  [TestNames.new](): void {
    assertTypeIs<Inputs['unconstrained'], Settings['unconstrained']>(IS_TRUE);
  }

  @settings.unconstrained
  @inputs.unconstrained.Should('be assignable to $UseElse')
  [TestNames.new](): void {
    assertTypeHas<Inputs['unconstrained'], Settings['unconstrained']>(IS_TRUE);
  }

  @settings.constrained
  @inputs.constrained.Should('be $UseElse<number>')
  [TestNames.new](): void {
    assertTypeIs<Inputs['constrained'], Settings['constrained']>(IS_TRUE);
  }

  @settings.unconstrained
  @inputs.constrained.Should('be assignable to $UseElse')
  [TestNames.new](): void {
    assertTypeHas<Inputs['constrained'], Settings['unconstrained']>(IS_TRUE);
  }

  @settings.constrainedUnion
  @inputs.constrainedUnion.Should('be $UseElse<PropertyKey>')
  [TestNames.new](): void {
    assertTypeIs<$Else<PropertyKey>, Settings['constrainedUnion']>(IS_TRUE);
  }

  @settings.unconstrained
  @inputs.constrainedUnion.Should('be assignable to $UseElse')
  [TestNames.new](): void {
    assertTypeHas<$Else<PropertyKey>, Settings['unconstrained']>(IS_TRUE);
  }

  @settings.constrained
  @inputs.unconstrained.Should('be unassignable to $UseElse<number>')
  [TestNames.new](): void {
    assertTypeHas<Inputs['unconstrained'], Settings['constrained']>(IS_FALSE);
  }

  @settings.constrained
  @inputs.constrained.Should('be assignable to $UseElse<number>')
  [TestNames.new](): void {
    assertTypeHas<Inputs['constrained'], Settings['constrained']>(IS_TRUE);
  }

  @settings.constrained
  @inputs.constrainedUnion.Should('be unassignable to $UseElse<number>')
  [TestNames.new](): void {
    assertTypeHas<$Else<PropertyKey>, Settings['constrained']>(IS_FALSE);
  }

  @settings.constrainedUnion
  @inputs.unconstrained.Should('be unassignable to $UseElse<PropertyKey>')
  [TestNames.new](): void {
    assertTypeHas<Inputs['unconstrained'], Settings['constrainedUnion']>(
      IS_FALSE,
    );
  }

  @settings.constrainedUnion
  @inputs.constrained.Should('be assignable to $UseElse<PropertyKey>')
  [TestNames.new](): void {
    assertTypeHas<Inputs['constrained'], Settings['constrainedUnion']>(IS_TRUE);
  }

  @settings.constrainedUnion
  @inputs.constrainedUnion.Should('be assignable to $UseElse<PropertyKey>')
  [TestNames.new](): void {
    assertTypeHas<$Else<PropertyKey>, Settings['constrainedUnion']>(IS_TRUE);
  }
}
