// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createInputs, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { Any, Nil } from '@kz/type-utils/types';

import type { _HandleTypeCheck } from './_handle_type_check.ts';

const IS_TRUE = true;

type AnyType = Any<'i11n#testing'>;
type ObjectType = {
  firstName: string;
  lastName: string;
  office: number;
};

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
  stringAny: ['any', 'string'],
  stringUnknown: ['unknown', 'string'],
  stringNever: ['never', 'string'],
  stringVoid: ['void', 'string'],
  stringString: ['string', 'string'],
  stringNil: ['Nil', 'string'],
  stringObject: ['Object', 'string'],
  nilAny: ['any', 'Nil'],
  nilUnknown: ['unknown', 'Nil'],
  nilNever: ['never', 'Nil'],
  nilVoid: ['void', 'Nil'],
  nilString: ['string', 'Nil'],
  nilNil: ['Nil', 'Nil'],
  nilObject: ['Object', 'Nil'],
  objectAny: ['any', 'Object'],
  objectUnknown: ['unknown', 'Object'],
  objectNever: ['never', 'Object'],
  objectVoid: ['void', 'Object'],
  objectString: ['string', 'Object'],
  objectNil: ['Nil', 'Object'],
  objectObject: ['Object', 'Object'],
});

@TestFixture('_HandleTypeCheck')
class _ {
  @takes.anyAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyAny'][0];
    type TargetType = Inputs['anyAny'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.anyUnknown.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyUnknown'][0];
    type TargetType = Inputs['anyUnknown'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.anyNever.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyNever'][0];
    type TargetType = Inputs['anyNever'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.anyVoid.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyVoid'][0];
    type TargetType = Inputs['anyVoid'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }
  @takes.anyString.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyString'][0];
    type TargetType = Inputs['anyString'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.anyNil.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyNil'][0];
    type TargetType = Inputs['anyNil'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.anyObject.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['anyObject'][0];
    type TargetType = Inputs['anyObject'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.unknownAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownAny'][0];
    type TargetType = Inputs['unknownAny'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.unknownUnknown.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownUnknown'][0];
    type TargetType = Inputs['unknownUnknown'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.unknownNever.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownNever'][0];
    type TargetType = Inputs['unknownNever'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.unknownVoid.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownVoid'][0];
    type TargetType = Inputs['unknownVoid'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }
  @takes.unknownString.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownString'][0];
    type TargetType = Inputs['unknownString'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.unknownNil.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownNil'][0];
    type TargetType = Inputs['unknownNil'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.unknownObject.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['unknownObject'][0];
    type TargetType = Inputs['unknownObject'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.neverAny.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverAny'][0];
    type TargetType = Inputs['neverAny'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, false>(IS_TRUE);
  }

  @takes.neverUnknown.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverUnknown'][0];
    type TargetType = Inputs['neverUnknown'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, false>(IS_TRUE);
  }

  @takes.neverNever.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['neverNever'][0];
    type TargetType = Inputs['neverNever'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.neverVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverVoid'][0];
    type TargetType = Inputs['neverVoid'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, false>(IS_TRUE);
  }

  @takes.neverString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverString'][0];
    type TargetType = Inputs['neverString'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, false>(IS_TRUE);
  }

  @takes.neverNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverNil'][0];
    type TargetType = Inputs['neverNil'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, false>(IS_TRUE);
  }

  @takes.neverObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['neverObject'][0];
    type TargetType = Inputs['neverObject'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, false>(IS_TRUE);
  }

  @takes.voidAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['voidAny'][0];
    type TargetType = Inputs['voidAny'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.voidUnknown.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['voidUnknown'][0];
    type TargetType = Inputs['voidUnknown'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, false>(IS_TRUE);
  }

  @takes.voidNever.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['voidNever'][0];
    type TargetType = Inputs['voidNever'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.voidVoid.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['voidVoid'][0];
    type TargetType = Inputs['voidVoid'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }
  @takes.voidString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['voidString'][0];
    type TargetType = Inputs['voidString'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, false>(IS_TRUE);
  }

  @takes.voidNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['voidNil'][0];
    type TargetType = Inputs['voidNil'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, false>(IS_TRUE);
  }

  @takes.voidObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['voidObject'][0];
    type TargetType = Inputs['voidObject'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, false>(IS_TRUE);
  }

  @takes.stringAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['stringAny'][0];
    type TargetType = Inputs['stringAny'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.stringUnknown.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringUnknown'][0];
    type TargetType = Inputs['stringUnknown'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, false>(IS_TRUE);
  }

  @takes.stringNever.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['stringNever'][0];
    type TargetType = Inputs['stringNever'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.stringVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringVoid'][0];
    type TargetType = Inputs['stringVoid'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, false>(IS_TRUE);
  }

  @takes.stringString.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['stringString'][0];
    type TargetType = Inputs['stringString'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.stringNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringNil'][0];
    type TargetType = Inputs['stringNil'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, false>(IS_TRUE);
  }

  @takes.stringObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['stringObject'][0];
    type TargetType = Inputs['stringObject'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, false>(IS_TRUE);
  }

  @takes.nilAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['nilAny'][0];
    type TargetType = Inputs['nilAny'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.nilUnknown.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilUnknown'][0];
    type TargetType = Inputs['nilUnknown'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, false>(IS_TRUE);
  }

  @takes.nilNever.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['nilNever'][0];
    type TargetType = Inputs['nilNever'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.nilVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilVoid'][0];
    type TargetType = Inputs['nilVoid'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, false>(IS_TRUE);
  }

  @takes.nilString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilString'][0];
    type TargetType = Inputs['nilString'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, false>(IS_TRUE);
  }

  @takes.nilNil.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['nilNil'][0];
    type TargetType = Inputs['nilNil'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.nilObject.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['nilObject'][0];
    type TargetType = Inputs['nilObject'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, false>(IS_TRUE);
  }

  @takes.objectAny.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['objectAny'][0];
    type TargetType = Inputs['objectAny'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.objectUnknown.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectUnknown'][0];
    type TargetType = Inputs['objectUnknown'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, false>(IS_TRUE);
  }

  @takes.objectNever.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['objectNever'][0];
    type TargetType = Inputs['objectNever'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }

  @takes.objectVoid.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectVoid'][0];
    type TargetType = Inputs['objectVoid'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, false>(IS_TRUE);
  }

  @takes.objectString.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectString'][0];
    type TargetType = Inputs['objectString'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, false>(IS_TRUE);
  }

  @takes.objectNil.Should('be false')
  [TestNames.new](): void {
    type Type = Inputs['objectNil'][0];
    type TargetType = Inputs['objectNil'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, false>(IS_TRUE);
  }

  @takes.objectObject.Should('be true')
  [TestNames.new](): void {
    type Type = Inputs['objectObject'][0];
    type TargetType = Inputs['objectObject'][1];

    assertTypeIs<_HandleTypeCheck<Type, TargetType>, true>(IS_TRUE);
  }
}
