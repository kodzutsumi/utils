// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createInputs, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas } from '@kz/testing/types';

import type { Callable } from '@kz/type-utils/function';

const IS_TRUE = true;

class TestClass {
  test(): void {}
}

function func(): void {}

const arrow = () => {};

type Inputs = {
  class: typeof TestClass;
  method: typeof TestClass.prototype.test;
  function: typeof func;
  arrow: typeof arrow;
};

const takes = createInputs<Inputs>({
  class: 'class',
  method: 'method',
  function: 'function',
  arrow: 'arrow',
});

@TestFixture('TaggedLike')
class _ {
  @takes.class.Should('satisfy')
  [TestNames.new](): void {
    assertTypeHas<Inputs['class'], Callable>(IS_TRUE);
  }

  @takes.method.Should('satisfy')
  [TestNames.new](): void {
    assertTypeHas<Inputs['method'], Callable>(IS_TRUE);
  }

  @takes.function.Should('satisfy')
  [TestNames.new](): void {
    assertTypeHas<Inputs['function'], Callable>(IS_TRUE);
  }

  @takes.arrow.Should('satisfy')
  [TestNames.new](): void {
    assertTypeHas<Inputs['arrow'], Callable>(IS_TRUE);
  }
}
