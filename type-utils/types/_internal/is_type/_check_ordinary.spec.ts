// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import {
  createGroups,
  createInputs,
  TestFixture,
  TestNames,
} from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsDistributed,
  $AsForward,
  $AsLoose,
  $AsReversed,
  $AsStrict,
  $AsUnified,
} from '@kz/type-utils/capabilities';

import type { Any, Nil } from '@kz/type-utils/types';

import type { _CheckOrdinary } from './_check_ordinary.ts';

const IS_TRUE = true;

type AnyType = Any<'i11n#testing'>;
type ObjectType = {
  firstName: string;
  lastName: string;
  office: number;
};

type Settings = {
  default: $AsForward & $AsUnified & $AsLoose;
  strict: $AsStrict;
  distributed: $AsDistributed;
  reversed: $AsReversed;
  reverseDistributed: $AsReversed & $AsDistributed;
};

const settings = createGroups<Settings>({
  default: 'Default',
  strict: 'Strict',
  distributed: 'Distributed',
  reversed: 'Reversed',
  reverseDistributed: 'Reverse Distributed',
});

type Inputs = {
  stringAny: [AnyType, string];
  stringUnknown: [unknown, string];
  stringNever: [never, string];
  stringVoid: [void, string];
  stringString: [string, string];
  stringNil: [Nil, string];
  stringObject: [ObjectType, string];
  nilAny: [AnyType, Nil];
  nilUnknown: [unknown, Nil];
  nilNever: [never, Nil];
  nilVoid: [void, Nil];
  nilString: [string, Nil];
  nilNil: [Nil, Nil];
  nilObject: [ObjectType, Nil];
  objectAny: [AnyType, ObjectType];
  objectUnknown: [unknown, ObjectType];
  objectNever: [never, ObjectType];
  objectVoid: [void, ObjectType];
  objectString: [string, ObjectType];
  objectNil: [Nil, ObjectType];
  objectObject: [ObjectType, ObjectType];
};

const takes = createInputs<Inputs>({
  stringAny: ['any', 'string'],
  stringUnknown: ['unknown', 'string'],
  stringNever: ['never', 'string'],
  stringVoid: ['void', 'string'],
  stringString: ['string', 'string'],
  stringNil: ['string', 'Nil'],
  stringObject: ['object type', 'string'],
  nilAny: ['any', 'Nil'],
  nilUnknown: ['unknown', 'Nil'],
  nilNever: ['never', 'Nil'],
  nilVoid: ['void', 'Nil'],
  nilString: ['string', 'Nil'],
  nilNil: ['Nil', 'Nil'],
  nilObject: ['object type', 'Nil'],
  objectAny: ['object type', 'any'],
  objectUnknown: ['unknown', 'object type'],
  objectNever: ['never', 'object type'],
  objectVoid: ['void', 'object type'],
  objectString: ['string', 'object type'],
  objectNil: ['Nil', 'object type'],
  objectObject: ['object type', 'object type'],
});

@TestFixture('_CheckOrdinary')
class _ {
  @settings.default
  @takes.stringAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['stringAny'][0];
    type TargetType = Inputs['stringAny'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.stringUnknown.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringUnknown'][0];
    type TargetType = Inputs['stringUnknown'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.stringNever.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['stringNever'][0];
    type TargetType = Inputs['stringNever'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.stringVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringVoid'][0];
    type TargetType = Inputs['stringVoid'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.stringString.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['stringString'][0];
    type TargetType = Inputs['stringString'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.stringNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringNil'][0];
    type TargetType = Inputs['stringNil'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.stringObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringObject'][0];
    type TargetType = Inputs['stringObject'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.nilAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['nilAny'][0];
    type TargetType = Inputs['nilAny'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.nilUnknown.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilUnknown'][0];
    type TargetType = Inputs['nilUnknown'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.nilNever.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['nilNever'][0];
    type TargetType = Inputs['nilNever'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.nilVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilVoid'][0];
    type TargetType = Inputs['nilVoid'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.nilString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilString'][0];
    type TargetType = Inputs['nilString'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.nilNil.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['nilNil'][0];
    type TargetType = Inputs['nilNil'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.nilObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilObject'][0];
    type TargetType = Inputs['nilObject'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.objectAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['objectAny'][0];
    type TargetType = Inputs['objectAny'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.objectUnknown.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectUnknown'][0];
    type TargetType = Inputs['objectUnknown'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.objectNever.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['objectNever'][0];
    type TargetType = Inputs['objectNever'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.objectVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectVoid'][0];
    type TargetType = Inputs['objectVoid'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.objectString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectString'][0];
    type TargetType = Inputs['objectString'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.objectNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectNil'][0];
    type TargetType = Inputs['objectNil'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.objectObject.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['objectObject'][0];
    type TargetType = Inputs['objectObject'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.stringAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['stringAny'][0];
    type TargetType = Inputs['stringAny'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['strict']>, true>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.stringUnknown.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringUnknown'][0];
    type TargetType = Inputs['stringUnknown'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.stringNever.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringNever'][0];
    type TargetType = Inputs['stringNever'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.stringVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringVoid'][0];
    type TargetType = Inputs['stringVoid'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.stringString.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['stringString'][0];
    type TargetType = Inputs['stringString'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['strict']>, true>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.stringNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringNil'][0];
    type TargetType = Inputs['stringNil'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.stringObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringObject'][0];
    type TargetType = Inputs['stringObject'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.nilAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['nilAny'][0];
    type TargetType = Inputs['nilAny'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['strict']>, true>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.nilUnknown.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilUnknown'][0];
    type TargetType = Inputs['nilUnknown'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.nilNever.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilNever'][0];
    type TargetType = Inputs['nilNever'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.nilVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilVoid'][0];
    type TargetType = Inputs['nilVoid'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.nilString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilString'][0];
    type TargetType = Inputs['nilString'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.nilNil.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['nilNil'][0];
    type TargetType = Inputs['nilNil'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['strict']>, true>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.nilObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilObject'][0];
    type TargetType = Inputs['nilObject'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.objectAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['objectAny'][0];
    type TargetType = Inputs['objectAny'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['strict']>, true>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.objectUnknown.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectUnknown'][0];
    type TargetType = Inputs['objectUnknown'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.objectNever.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectNever'][0];
    type TargetType = Inputs['objectNever'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.objectVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectVoid'][0];
    type TargetType = Inputs['objectVoid'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.objectString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectString'][0];
    type TargetType = Inputs['objectString'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.objectNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectNil'][0];
    type TargetType = Inputs['objectNil'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.objectObject.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['objectObject'][0];
    type TargetType = Inputs['objectObject'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['strict']>, true>(
      IS_TRUE,
    );
  }

  @settings.distributed
  @takes.stringAny.Should('be boolean')
  [TestNames.new](): void {
    type Type = Inputs['stringAny'][0];
    type TargetType = Inputs['stringAny'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['distributed']>,
      boolean
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.stringUnknown.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringUnknown'][0];
    type TargetType = Inputs['stringUnknown'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.stringNever.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringNever'][0];
    type TargetType = Inputs['stringNever'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.stringVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringVoid'][0];
    type TargetType = Inputs['stringVoid'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }
  @settings.distributed
  @takes.stringString.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['stringString'][0];
    type TargetType = Inputs['stringString'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['distributed']>,
      true
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.stringNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringNil'][0];
    type TargetType = Inputs['stringNil'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.stringObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringObject'][0];
    type TargetType = Inputs['stringObject'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.nilAny.Should('be boolean')
  [TestNames.new](): void {
    type Type = Inputs['nilAny'][0];
    type TargetType = Inputs['nilAny'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['distributed']>,
      boolean
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.nilUnknown.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilUnknown'][0];
    type TargetType = Inputs['nilUnknown'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.nilNever.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilNever'][0];
    type TargetType = Inputs['nilNever'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.nilVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilVoid'][0];
    type TargetType = Inputs['nilVoid'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.nilString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilString'][0];
    type TargetType = Inputs['nilString'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.nilNil.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['nilNil'][0];
    type TargetType = Inputs['nilNil'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['distributed']>,
      true
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.nilObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilObject'][0];
    type TargetType = Inputs['nilObject'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.objectAny.Should('be boolean')
  [TestNames.new](): void {
    type Type = Inputs['objectAny'][0];
    type TargetType = Inputs['objectAny'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['distributed']>,
      boolean
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.objectUnknown.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectUnknown'][0];
    type TargetType = Inputs['objectUnknown'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.objectNever.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectNever'][0];
    type TargetType = Inputs['objectNever'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.objectVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectVoid'][0];
    type TargetType = Inputs['objectVoid'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }
  @settings.distributed
  @takes.objectString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectString'][0];
    type TargetType = Inputs['objectString'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.objectNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectNil'][0];
    type TargetType = Inputs['objectNil'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.objectObject.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['objectObject'][0];
    type TargetType = Inputs['objectObject'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['distributed']>,
      true
    >(IS_TRUE);
  }

  @settings.reversed
  @takes.stringAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['stringAny'][0];
    type TargetType = Inputs['stringAny'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.stringUnknown.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['stringUnknown'][0];
    type TargetType = Inputs['stringUnknown'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.stringNever.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringNever'][0];
    type TargetType = Inputs['stringNever'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.stringVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringVoid'][0];
    type TargetType = Inputs['stringVoid'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.stringString.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['stringString'][0];
    type TargetType = Inputs['stringString'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.stringNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringNil'][0];
    type TargetType = Inputs['stringNil'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.stringObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringObject'][0];
    type TargetType = Inputs['stringObject'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.nilAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['nilAny'][0];
    type TargetType = Inputs['nilAny'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.nilUnknown.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['nilUnknown'][0];
    type TargetType = Inputs['nilUnknown'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.nilNever.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilNever'][0];
    type TargetType = Inputs['nilNever'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.nilVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilVoid'][0];
    type TargetType = Inputs['nilVoid'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }
  @settings.reversed
  @takes.nilString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilString'][0];
    type TargetType = Inputs['nilString'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.nilNil.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['nilNil'][0];
    type TargetType = Inputs['nilNil'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.nilObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilObject'][0];
    type TargetType = Inputs['nilObject'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.objectAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['objectAny'][0];
    type TargetType = Inputs['objectAny'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.objectUnknown.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['objectUnknown'][0];
    type TargetType = Inputs['objectUnknown'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.objectNever.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectNever'][0];
    type TargetType = Inputs['objectNever'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.objectVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectVoid'][0];
    type TargetType = Inputs['objectVoid'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.objectString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectString'][0];
    type TargetType = Inputs['objectString'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.objectNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectNil'][0];
    type TargetType = Inputs['objectNil'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.objectObject.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['objectObject'][0];
    type TargetType = Inputs['objectObject'][1];

    assertTypeIs<_CheckOrdinary<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reverseDistributed
  @takes.stringAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['stringAny'][0];
    type TargetType = Inputs['stringAny'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['reverseDistributed']>,
      true
    >(IS_TRUE);
  }

  @settings.reverseDistributed
  @takes.stringUnknown.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['stringUnknown'][0];
    type TargetType = Inputs['stringUnknown'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['reverseDistributed']>,
      true
    >(IS_TRUE);
  }

  @settings.reverseDistributed
  @takes.stringNever.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringNever'][0];
    type TargetType = Inputs['stringNever'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['reverseDistributed']>,
      false
    >(IS_TRUE);
  }

  @settings.reverseDistributed
  @takes.stringVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringVoid'][0];
    type TargetType = Inputs['stringVoid'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['reverseDistributed']>,
      false
    >(IS_TRUE);
  }

  @settings.reverseDistributed
  @takes.stringString.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['stringString'][0];
    type TargetType = Inputs['stringString'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['reverseDistributed']>,
      true
    >(IS_TRUE);
  }

  @settings.reverseDistributed
  @takes.stringNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringNil'][0];
    type TargetType = Inputs['stringNil'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['reverseDistributed']>,
      false
    >(IS_TRUE);
  }

  @settings.reverseDistributed
  @takes.stringObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringObject'][0];
    type TargetType = Inputs['stringObject'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['reverseDistributed']>,
      false
    >(IS_TRUE);
  }

  @settings.reverseDistributed
  @takes.nilAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['nilAny'][0];
    type TargetType = Inputs['nilAny'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['reverseDistributed']>,
      true
    >(IS_TRUE);
  }

  @settings.reverseDistributed
  @takes.nilUnknown.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['nilUnknown'][0];
    type TargetType = Inputs['nilUnknown'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['reverseDistributed']>,
      true
    >(IS_TRUE);
  }

  @settings.reverseDistributed
  @takes.nilNever.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilNever'][0];
    type TargetType = Inputs['nilNever'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['reverseDistributed']>,
      false
    >(IS_TRUE);
  }

  @settings.reverseDistributed
  @takes.nilVoid.Should('be boolean')
  [TestNames.new](): void {
    type Type = Inputs['nilVoid'][0];
    type TargetType = Inputs['nilVoid'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['reverseDistributed']>,
      boolean
    >(IS_TRUE);
  }

  @settings.reverseDistributed
  @takes.nilString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilString'][0];
    type TargetType = Inputs['nilString'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['reverseDistributed']>,
      false
    >(IS_TRUE);
  }

  @settings.reverseDistributed
  @takes.nilNil.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['nilNil'][0];
    type TargetType = Inputs['nilNil'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['reverseDistributed']>,
      true
    >(IS_TRUE);
  }

  @settings.reverseDistributed
  @takes.nilObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilObject'][0];
    type TargetType = Inputs['nilObject'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['reverseDistributed']>,
      false
    >(IS_TRUE);
  }

  @settings.reverseDistributed
  @takes.objectAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['objectAny'][0];
    type TargetType = Inputs['objectAny'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['reverseDistributed']>,
      true
    >(IS_TRUE);
  }

  @settings.reverseDistributed
  @takes.objectUnknown.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['objectUnknown'][0];
    type TargetType = Inputs['objectUnknown'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['reverseDistributed']>,
      true
    >(IS_TRUE);
  }

  @settings.reverseDistributed
  @takes.objectNever.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectNever'][0];
    type TargetType = Inputs['objectNever'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['reverseDistributed']>,
      false
    >(IS_TRUE);
  }

  @settings.reverseDistributed
  @takes.objectVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectVoid'][0];
    type TargetType = Inputs['objectVoid'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['reverseDistributed']>,
      false
    >(IS_TRUE);
  }

  @settings.reverseDistributed
  @takes.objectString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectString'][0];
    type TargetType = Inputs['objectString'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['reverseDistributed']>,
      false
    >(IS_TRUE);
  }

  @settings.reverseDistributed
  @takes.objectNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectNil'][0];
    type TargetType = Inputs['objectNil'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['reverseDistributed']>,
      false
    >(IS_TRUE);
  }

  @settings.reverseDistributed
  @takes.objectObject.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['objectObject'][0];
    type TargetType = Inputs['objectObject'][1];

    assertTypeIs<
      _CheckOrdinary<Type, TargetType, Settings['reverseDistributed']>,
      true
    >(IS_TRUE);
  }
}
