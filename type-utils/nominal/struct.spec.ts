// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { Struct } from '@kz/type-utils/nominal';
import type { Widen } from '@kz/type-utils/types';

const IS_TRUE = true;

@TestFixture('Struct')
class _ {
  @Should('create a struct type')
  [TestNames.new](): void {
    type User = Struct<{
      name: string;
      age: number;
    }, 'User'>;

    assertTypeHas<User, {
      name: string;
      age: number;
    }>(IS_TRUE);
  }

  @Should('be assignable with a type assertion')
  [TestNames.new](): void {
    type User = Struct<{
      name: string;
      age: number;
    }, 'User'>;

    const user = { name: 'Alice', age: 30 } as User;

    assertTypeIs<typeof user, User>(IS_TRUE);
  }

  @Should('fail assigned by type assignment')
  [TestNames.new](): void {
    type User = Struct<{
      name: string;
      age: number;
    }, 'User'>;

    // @ts-expect-error Requires type assertion to assign a Struct type
    const _user: User = { name: 'Alice', age: 30 };
  }

  @Should('allow sub-typing')
  [TestNames.new](): void {
    type User = Struct<{
      name: string;
      age: number;
    }, 'User'>;

    type Admin = Struct<User & { roles: string[] }, 'Admin'>;

    const admin = { name: 'Alice', age: 30, roles: ['admin'] } as Admin;
    const user: User = admin;

    assertTypeIs<typeof user, User>(IS_TRUE);
  }

  @Should('fail assigning a supertype to a subtype')
  [TestNames.new](): void {
    type User = Struct<{
      name: string;
      age: number;
    }, 'User'>;

    type Admin = Struct<User & { roles: string[] }, 'Admin'>;

    const user = { name: 'Alice', age: 30 } as User;

    // @ts-expect-error Cannot assign a supertype to a subtype without type assertion
    const _admin: Admin = user;
  }

  @Should('widen to the unstructured type')
  [TestNames.new](): void {
    type User = Struct<{
      name: string;
      age: number;
    }, 'User'>;

    type WidenedUser = Widen<User>;

    assertTypeHas<WidenedUser, { name: string; age: number }>(IS_TRUE);
  }
}
