// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas } from '@kz/testing/types';

import type { $DepthLevel, $DepthValue } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$DepthValue')
class _ {
  @Should('contain boolean')
  [TestNames.new](): void {
    assertTypeHas<$DepthValue, boolean>(IS_TRUE);
  }

  @Should('contain $DepthLevel')
  [TestNames.new](): void {
    assertTypeHas<$DepthValue, $DepthLevel>(IS_TRUE);
  }
}
