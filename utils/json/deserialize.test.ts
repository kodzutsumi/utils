// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { JsonValue } from '@kz/type-utils/json';
import { deserialize, serialize } from '@kz/utils/json';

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

const json = serialize<Data>({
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

@TestFixture('deserialize')
class _ {
  @Should('be deserializable to the correct type')
  [TestNames.new](): void {
    const data = deserialize(json);

    assertTypeIs<typeof data, Data>(IS_TRUE);
  }

  @Should('be deserializable to a JsonValue')
  [TestNames.new](): void {
    const data = deserialize('{"name": "john"}');

    assertTypeIs<typeof data, JsonValue>(IS_TRUE);
  }
}
