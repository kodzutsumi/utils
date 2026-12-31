// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { Widen } from '@kz/type-utils/types';
import type { Brand } from '@kz/type-utils/nominal';

const IS_TRUE = true;

@TestFixture('Brand')
class _ {
  @Should('be a branded type')
  [TestNames.new](): void {
    assertTypeIs<Brand<string, 'UserName'>, Brand<string, 'UserName'>>(IS_TRUE);
  }

  @Should('have a string type')
  [TestNames.new](): void {
    assertTypeHas<Brand<string, 'UserName'>, string>(IS_TRUE);
  }

  @Should('assign with type assertion')
  [TestNames.new](): void {
    type UserName = Brand<string, 'UserName'>;

    const userName = 'jperson@example.com' as UserName;

    assertTypeIs<typeof userName, UserName>(IS_TRUE);
  }

  @Should('allow sub-typing')
  [TestNames.new](): void {
    type UserName = Brand<string, 'UserName'>;
    type Email = Brand<UserName, 'Email'>;

    const email = 'jperson@example.com' as Email;
    const userName: UserName = email;

    assertTypeIs<typeof userName, UserName>(IS_TRUE);
  }

  @Should('fail direct assignment of unbranded types')
  [TestNames.new](): void {
    type UserName = Brand<string, 'UserName'>;

    const userName = 'jperson@example.com';
    // @ts-expect-error: should fail direct assignment of unbranded types
    const _unbranded: UserName = userName;
  }

  @Should('fail on super-typing')
  [TestNames.new](): void {
    type UserName = Brand<string, 'UserName'>;
    type Email = Brand<UserName, 'Email'>;

    const userName = 'jperson@example.com' as UserName;
    // @ts-expect-error: should fail on super-typing
    const _email: Email = userName;
  }

  @Should('widen to an unbranded type')
  [TestNames.new](): void {
    type UserName = Brand<string, 'UserName'>;

    assertTypeIs<Widen<UserName>, string>(IS_TRUE);
  }
}
