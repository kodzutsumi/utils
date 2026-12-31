// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { Widen } from '@kz/type-utils/types';
import type { Flavor } from '@kz/type-utils/nominal';

const IS_TRUE = true;

@TestFixture('Flavor')
class _ {
  @Should('be a flavored type')
  [TestNames.new](): void {
    assertTypeIs<Flavor<string, 'UserName'>, Flavor<string, 'UserName'>>(
      IS_TRUE,
    );
  }

  @Should('have a string type')
  [TestNames.new](): void {
    assertTypeHas<Flavor<string, 'UserName'>, string>(IS_TRUE);
  }

  @Should('assign with type assertion')
  [TestNames.new](): void {
    type UserName = Flavor<string, 'UserName'>;

    const userName = 'jperson@example.com' as UserName;

    assertTypeIs<typeof userName, UserName>(IS_TRUE);
  }

  @Should('allow direct assignment of unflavored types')
  [TestNames.new](): void {
    type UserName = Flavor<string, 'UserName'>;

    const userName = 'jperson@example.com';
    const unflavored: UserName = userName;

    assertTypeIs<typeof unflavored, UserName>(IS_TRUE);
  }

  @Should('allow sub-typing')
  [TestNames.new](): void {
    type UserName = Flavor<string, 'UserName'>;
    type Email = Flavor<UserName, 'Email'>;

    const email = 'jperson@example.com' as Email;
    const userName: UserName = email;

    assertTypeIs<typeof userName, UserName>(IS_TRUE);
  }

  @Should('fail on super-typing')
  [TestNames.new](): void {
    type UserName = Flavor<string, 'UserName'>;
    type Email = Flavor<UserName, 'Email'>;

    const userName = 'jperson@example.com' as UserName;
    // @ts-expect-error: should fail on super-typing
    const _email: Email = userName;
  }

  @Should('widen to an unflavored type')
  [TestNames.new](): void {
    type UserName = Flavor<string, 'UserName'>;

    assertTypeIs<Widen<UserName>, string>(IS_TRUE);
  }
}
