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

import type { _CheckSpecial } from './_check_special.ts';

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
  anyAny: [AnyType, AnyType];
  anyUnknown: [unknown, AnyType];
  anyNever: [never, AnyType];
  anyVoid: [void, AnyType];
  anyString: [string, AnyType];
  anyNil: [Nil, AnyType];
  anyObject: [ObjectType, AnyType];
  unknownAny: [AnyType, unknown];
  unknownUnknown: [unknown, unknown];
  unknownNever: [never, unknown];
  unknownVoid: [void, unknown];
  unknownString: [string, unknown];
  unknownNil: [Nil, unknown];
  unknownObject: [ObjectType, unknown];
  neverAny: [AnyType, never];
  neverUnknown: [unknown, never];
  neverNever: [never, never];
  neverVoid: [void, never];
  neverString: [string, never];
  neverNil: [Nil, never];
  neverObject: [ObjectType, never];
  voidAny: [AnyType, void];
  voidUnknown: [unknown, void];
  voidNever: [never, void];
  voidVoid: [void, void];
  voidString: [string, void];
  voidNil: [Nil, void];
  voidObject: [ObjectType, void];
};

const takes = createInputs<Inputs>({
  anyAny: ['any', 'any'],
  anyUnknown: ['unknown', 'any'],
  anyNever: ['never', 'any'],
  anyVoid: ['void', 'any'],
  anyString: ['string', 'any'],
  anyNil: ['Nil', 'any'],
  anyObject: ['Object', 'any'],
  unknownAny: ['any', 'unknown'],
  unknownUnknown: ['unknown', 'unknown'],
  unknownNever: ['never', 'unknown'],
  unknownVoid: ['void', 'unknown'],
  unknownString: ['string', 'unknown'],
  unknownNil: ['Nil', 'unknown'],
  unknownObject: ['Object', 'unknown'],
  neverAny: ['any', 'never'],
  neverUnknown: ['unknown', 'never'],
  neverNever: ['never', 'never'],
  neverVoid: ['void', 'never'],
  neverString: ['string', 'never'],
  neverNil: ['Nil', 'never'],
  neverObject: ['Object', 'never'],
  voidAny: ['any', 'void'],
  voidUnknown: ['unknown', 'void'],
  voidNever: ['never', 'void'],
  voidVoid: ['void', 'void'],
  voidString: ['string', 'void'],
  voidNil: ['Nil', 'void'],
  voidObject: ['Object', 'void'],
});

@TestFixture('_CheckSpecial')
class _ {
  @settings.default
  @takes.anyAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyAny'][0];
    type TargetType = Inputs['anyAny'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.anyUnknown.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyUnknown'][0];
    type TargetType = Inputs['anyUnknown'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.anyNever.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyNever'][0];
    type TargetType = Inputs['anyNever'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.anyVoid.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyVoid'][0];
    type TargetType = Inputs['anyVoid'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }
  @settings.default
  @takes.anyString.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyString'][0];
    type TargetType = Inputs['anyString'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.anyNil.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyNil'][0];
    type TargetType = Inputs['anyNil'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.anyObject.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyObject'][0];
    type TargetType = Inputs['anyObject'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.unknownAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownAny'][0];
    type TargetType = Inputs['unknownAny'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.unknownUnknown.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownUnknown'][0];
    type TargetType = Inputs['unknownUnknown'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.unknownNever.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownNever'][0];
    type TargetType = Inputs['unknownNever'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.unknownVoid.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownVoid'][0];
    type TargetType = Inputs['unknownVoid'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }
  @settings.default
  @takes.unknownString.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownString'][0];
    type TargetType = Inputs['unknownString'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.unknownNil.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownNil'][0];
    type TargetType = Inputs['unknownNil'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.unknownObject.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownObject'][0];
    type TargetType = Inputs['unknownObject'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.neverAny.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverAny'][0];
    type TargetType = Inputs['neverAny'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.neverUnknown.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverUnknown'][0];
    type TargetType = Inputs['neverUnknown'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.neverNever.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['neverNever'][0];
    type TargetType = Inputs['neverNever'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.neverVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverVoid'][0];
    type TargetType = Inputs['neverVoid'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.neverString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverString'][0];
    type TargetType = Inputs['neverString'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.neverNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverNil'][0];
    type TargetType = Inputs['neverNil'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.neverObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverObject'][0];
    type TargetType = Inputs['neverObject'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.voidAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['voidAny'][0];
    type TargetType = Inputs['voidAny'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.voidUnknown.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['voidUnknown'][0];
    type TargetType = Inputs['voidUnknown'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.voidNever.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['voidNever'][0];
    type TargetType = Inputs['voidNever'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.voidVoid.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['voidVoid'][0];
    type TargetType = Inputs['voidVoid'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, true>(
      IS_TRUE,
    );
  }
  @settings.default
  @takes.voidString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['voidString'][0];
    type TargetType = Inputs['voidString'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.voidNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['voidNil'][0];
    type TargetType = Inputs['voidNil'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.default
  @takes.voidObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['voidObject'][0];
    type TargetType = Inputs['voidObject'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.anyAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyAny'][0];
    type TargetType = Inputs['anyAny'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, true>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.anyUnknown.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['anyUnknown'][0];
    type TargetType = Inputs['anyUnknown'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.anyNever.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['anyNever'][0];
    type TargetType = Inputs['anyNever'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.anyVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['anyVoid'][0];
    type TargetType = Inputs['anyVoid'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }
  @settings.strict
  @takes.anyString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['anyString'][0];
    type TargetType = Inputs['anyString'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.anyNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['anyNil'][0];
    type TargetType = Inputs['anyNil'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.anyObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['anyObject'][0];
    type TargetType = Inputs['anyObject'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.unknownAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownAny'][0];
    type TargetType = Inputs['unknownAny'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, true>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.unknownUnknown.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownUnknown'][0];
    type TargetType = Inputs['unknownUnknown'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, true>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.unknownNever.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['unknownNever'][0];
    type TargetType = Inputs['unknownNever'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.unknownVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['unknownVoid'][0];
    type TargetType = Inputs['unknownVoid'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.unknownString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['unknownString'][0];
    type TargetType = Inputs['unknownString'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.unknownNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['unknownNil'][0];
    type TargetType = Inputs['unknownNil'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.unknownObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['unknownObject'][0];
    type TargetType = Inputs['unknownObject'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.neverAny.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverAny'][0];
    type TargetType = Inputs['neverAny'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.neverUnknown.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverUnknown'][0];
    type TargetType = Inputs['neverUnknown'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.neverNever.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['neverNever'][0];
    type TargetType = Inputs['neverNever'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, true>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.neverVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverVoid'][0];
    type TargetType = Inputs['neverVoid'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }
  @settings.strict
  @takes.neverString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverString'][0];
    type TargetType = Inputs['neverString'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.neverNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverNil'][0];
    type TargetType = Inputs['neverNil'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.neverObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverObject'][0];
    type TargetType = Inputs['neverObject'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.voidAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['voidAny'][0];
    type TargetType = Inputs['voidAny'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, true>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.voidUnknown.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['voidUnknown'][0];
    type TargetType = Inputs['voidUnknown'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.voidNever.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['voidNever'][0];
    type TargetType = Inputs['voidNever'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.voidVoid.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['voidVoid'][0];
    type TargetType = Inputs['voidVoid'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, true>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.voidString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['voidString'][0];
    type TargetType = Inputs['voidString'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.voidNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['voidNil'][0];
    type TargetType = Inputs['voidNil'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @takes.voidObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['voidObject'][0];
    type TargetType = Inputs['voidObject'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['strict']>, false>(
      IS_TRUE,
    );
  }

  @settings.distributed
  @takes.anyAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyAny'][0];
    type TargetType = Inputs['anyAny'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      true
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.anyUnknown.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyUnknown'][0];
    type TargetType = Inputs['anyUnknown'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      true
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.anyNever.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['anyNever'][0];
    type TargetType = Inputs['anyNever'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.anyVoid.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyVoid'][0];
    type TargetType = Inputs['anyVoid'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      true
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.anyString.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyString'][0];
    type TargetType = Inputs['anyString'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      true
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.anyNil.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyNil'][0];
    type TargetType = Inputs['anyNil'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      true
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.anyObject.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyObject'][0];
    type TargetType = Inputs['anyObject'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      true
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.unknownAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownAny'][0];
    type TargetType = Inputs['unknownAny'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      true
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.unknownUnknown.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownUnknown'][0];
    type TargetType = Inputs['unknownUnknown'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      true
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.unknownNever.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['unknownNever'][0];
    type TargetType = Inputs['unknownNever'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.unknownVoid.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownVoid'][0];
    type TargetType = Inputs['unknownVoid'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      true
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.unknownString.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownString'][0];
    type TargetType = Inputs['unknownString'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      true
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.unknownNil.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownNil'][0];
    type TargetType = Inputs['unknownNil'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      true
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.unknownObject.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownObject'][0];
    type TargetType = Inputs['unknownObject'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      true
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.neverAny.Should('be boolean')
  [TestNames.new](): void {
    type Type = Inputs['neverAny'][0];
    type TargetType = Inputs['neverAny'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      boolean
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.neverUnknown.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverUnknown'][0];
    type TargetType = Inputs['neverUnknown'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.neverNever.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverNever'][0];
    type TargetType = Inputs['neverNever'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.neverVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverVoid'][0];
    type TargetType = Inputs['neverVoid'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }
  @settings.distributed
  @takes.neverString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverString'][0];
    type TargetType = Inputs['neverString'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.neverNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverNil'][0];
    type TargetType = Inputs['neverNil'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.neverObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverObject'][0];
    type TargetType = Inputs['neverObject'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.voidAny.Should('be boolean')
  [TestNames.new](): void {
    type Type = Inputs['voidAny'][0];
    type TargetType = Inputs['voidAny'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      boolean
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.voidUnknown.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['voidUnknown'][0];
    type TargetType = Inputs['voidUnknown'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.voidNever.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['voidNever'][0];
    type TargetType = Inputs['voidNever'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.voidVoid.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['voidVoid'][0];
    type TargetType = Inputs['voidVoid'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      true
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.voidString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['voidString'][0];
    type TargetType = Inputs['voidString'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.voidNil.Should('be boolean')
  [TestNames.new](): void {
    type Type = Inputs['voidNil'][0];
    type TargetType = Inputs['voidNil'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      boolean
    >(IS_TRUE);
  }

  @settings.distributed
  @takes.voidObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['voidObject'][0];
    type TargetType = Inputs['voidObject'][1];

    assertTypeIs<
      _CheckSpecial<Type, TargetType, Settings['distributed']>,
      false
    >(IS_TRUE);
  }

  @settings.reversed
  @takes.anyAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyAny'][0];
    type TargetType = Inputs['anyAny'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.anyUnknown.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyUnknown'][0];
    type TargetType = Inputs['anyUnknown'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.anyNever.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['anyNever'][0];
    type TargetType = Inputs['anyNever'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.anyVoid.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyVoid'][0];
    type TargetType = Inputs['anyVoid'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.anyString.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyString'][0];
    type TargetType = Inputs['anyString'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.anyNil.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyNil'][0];
    type TargetType = Inputs['anyNil'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.anyObject.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyObject'][0];
    type TargetType = Inputs['anyObject'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.unknownAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownAny'][0];
    type TargetType = Inputs['unknownAny'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.unknownUnknown.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownUnknown'][0];
    type TargetType = Inputs['unknownUnknown'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.unknownNever.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['unknownNever'][0];
    type TargetType = Inputs['unknownNever'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.unknownVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['unknownVoid'][0];
    type TargetType = Inputs['unknownVoid'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }
  @settings.reversed
  @takes.unknownString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['unknownString'][0];
    type TargetType = Inputs['unknownString'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.unknownNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['unknownNil'][0];
    type TargetType = Inputs['unknownNil'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.unknownObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['unknownObject'][0];
    type TargetType = Inputs['unknownObject'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.neverAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['neverAny'][0];
    type TargetType = Inputs['neverAny'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.neverUnknown.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['neverUnknown'][0];
    type TargetType = Inputs['neverUnknown'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.neverNever.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['neverNever'][0];
    type TargetType = Inputs['neverNever'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.neverVoid.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['neverVoid'][0];
    type TargetType = Inputs['neverVoid'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.neverString.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['neverString'][0];
    type TargetType = Inputs['neverString'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.neverNil.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['neverNil'][0];
    type TargetType = Inputs['neverNil'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.neverObject.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['neverObject'][0];
    type TargetType = Inputs['neverObject'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.voidAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['voidAny'][0];
    type TargetType = Inputs['voidAny'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.voidUnknown.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['voidUnknown'][0];
    type TargetType = Inputs['voidUnknown'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.voidNever.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['voidNever'][0];
    type TargetType = Inputs['voidNever'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.voidVoid.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['voidVoid'][0];
    type TargetType = Inputs['voidVoid'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }
  @settings.reversed
  @takes.voidString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['voidString'][0];
    type TargetType = Inputs['voidString'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.voidNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['voidNil'][0];
    type TargetType = Inputs['voidNil'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @takes.voidObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['voidObject'][0];
    type TargetType = Inputs['voidObject'][1];

    assertTypeIs<_CheckSpecial<Type, TargetType, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }
}
