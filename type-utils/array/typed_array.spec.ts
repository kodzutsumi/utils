// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createInputs, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas } from '@kz/testing/types';

import type { TypedArray } from '@kz/type-utils/array';

const IS_TRUE = true;

type TypedArrays = {
  Int8Array: Int8Array;
  Uint8Array: Uint8Array;
  Uint8ClampedArray: Uint8ClampedArray;
  Int16Array: Int16Array;
  Uint16Array: Uint16Array;
  Int32Array: Int32Array;
  Uint32Array: Uint32Array;
  Float32Array: Float32Array;
  Float64Array: Float64Array;
  BigInt64Array: BigInt64Array;
  BigUint64Array: BigUint64Array;
};

const takes = createInputs<TypedArrays>({
  Int8Array: 'Int8Array',
  Uint8Array: 'Uint8Array',
  Uint8ClampedArray: 'Uint8ClampedArray',
  Int16Array: 'Int16Array',
  Uint16Array: 'Uint16Array',
  Int32Array: 'Int32Array',
  Uint32Array: 'Uint32Array',
  Float32Array: 'Float32Array',
  Float64Array: 'Float64Array',
  BigInt64Array: 'BigInt64Array',
  BigUint64Array: 'BigUint64Array',
});

@TestFixture('TypedArray')
class _ {
  @takes.Int8Array.Should('satisfy')
  [TestNames.new](): void {
    assertTypeHas<TypedArray, TypedArrays['Int8Array']>(IS_TRUE);
  }

  @takes.Uint8Array.Should('satisfy')
  [TestNames.new](): void {
    assertTypeHas<TypedArray, TypedArrays['Uint8Array']>(IS_TRUE);
  }

  @takes.Uint8ClampedArray.Should('satisfy')
  [TestNames.new](): void {
    assertTypeHas<TypedArray, TypedArrays['Uint8ClampedArray']>(IS_TRUE);
  }

  @takes.Int16Array.Should('satisfy')
  [TestNames.new](): void {
    assertTypeHas<TypedArray, TypedArrays['Int16Array']>(IS_TRUE);
  }

  @takes.Uint16Array.Should('satisfy')
  [TestNames.new](): void {
    assertTypeHas<TypedArray, TypedArrays['Uint16Array']>(IS_TRUE);
  }

  @takes.Int32Array.Should('satisfy')
  [TestNames.new](): void {
    assertTypeHas<TypedArray, TypedArrays['Int32Array']>(IS_TRUE);
  }

  @takes.Uint32Array.Should('satisfy')
  [TestNames.new](): void {
    assertTypeHas<TypedArray, TypedArrays['Uint32Array']>(IS_TRUE);
  }

  @takes.Float32Array.Should('satisfy')
  [TestNames.new](): void {
    assertTypeHas<TypedArray, TypedArrays['Float32Array']>(IS_TRUE);
  }

  @takes.Float64Array.Should('satisfy')
  [TestNames.new](): void {
    assertTypeHas<TypedArray, TypedArrays['Float64Array']>(IS_TRUE);
  }

  @takes.BigInt64Array.Should('satisfy')
  [TestNames.new](): void {
    assertTypeHas<TypedArray, TypedArrays['BigInt64Array']>(IS_TRUE);
  }

  @takes.BigUint64Array.Should('satisfy')
  [TestNames.new](): void {
    assertTypeHas<TypedArray, TypedArrays['BigUint64Array']>(IS_TRUE);
  }
}
