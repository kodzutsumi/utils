// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import { serialize } from '@kz/utils/json';
import type { JsonOf } from '@kz/type-utils/json';

const IS_TRUE = true;

type Data = {
  first: string;
  last: string;
  age: number;
  dates: {
    birth: {
      month: number;
      day: number;
    };
    hire: {
      month: number;
      day: number;
      year: number;
    };
  };
  active: boolean;
};

const json = serialize({
  first: 'john',
  last: 'doe',
  age: 30,
  dates: {
    birth: {
      month: 1,
      day: 15,
    },
    hire: {
      month: 6,
      day: 1,
      year: 2020,
    },
  },
  active: true,
});

@TestFixture('serialize')
class _ {
  @Should('be a tagged json string')
  [TestNames.new](): void {
    assertTypeIs<typeof json, JsonOf<Data>>(IS_TRUE);
  }
}
