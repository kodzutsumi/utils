// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createGroups, Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { Clean } from '@kz/type-utils/types';
import type {
  $AsDeep,
  $AsShallow,
  $LevelOf,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

type Nested = {
  string: string;
  number: number;
};

type Nested2 = {
  string: string;
  number: number;
  nested: Nested;
};
type TestData = {
  string: string;
  number: number;
  nested: Nested2;
  both: Nested | Nested2;
};

type CleanedDeep = {
  string: string;
  number: number;
  nested: {
    string: string;
    number: number;
    nested: {
      string: string;
      number: number;
    };
  };
  both: {
    string: string;
    number: number;
    nested: {
      string: string;
      number: number;
    };
  } | {
    string: string;
    number: number;
  };
};

type Settings = {
  shallow: $AsShallow;
  deep: $AsDeep;
  leveled: $LevelOf<1>;
};

const settings = createGroups<Settings>({
  shallow: '$AsShallow',
  deep: '$AsDeep',
  leveled: '$LevelOf<1>',
});

/**
 * Hover over the results in the `assertType` of each test.
 */
@TestFixture('Clean')
class _ {
  @settings.shallow
  @Should('be equal')
  [TestNames.new](): void {
    type Result = Clean<TestData, Settings['shallow']>;

    // The `Result.both` is a union of `Nested` and `Nested2`
    assertTypeIs<Result, TestData>(IS_TRUE);
  }

  @settings.leveled
  @Should('be equal')
  [TestNames.new](): void {
    type Result = Clean<TestData, Settings['leveled']>;

    // The `Result.both.nested.nested` is `Nested`
    assertTypeIs<Result, CleanedDeep>(IS_TRUE);
  }

  @settings.deep
  @Should('be equal')
  [TestNames.new](): void {
    type Result = Clean<TestData, Settings['deep']>;

    // All properties of `Result` are recursively expanded.
    assertTypeIs<Result, CleanedDeep>(IS_TRUE);
  }
}
