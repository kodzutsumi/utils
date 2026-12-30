// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { ExtractTaggedMetadata, Tagged } from '@kz/type-utils/nominal';
import type { Widen } from '@kz/type-utils/types';

const IS_TRUE = true;

@TestFixture('Tagged')
class _ {
  @Should('create a tagged type')
  [TestNames.new](): void {
    type Username = Tagged<string, 'Username'>;

    assertTypeHas<Username, string>(IS_TRUE);
  }

  @Should('be assignable with a type assertion')
  [TestNames.new](): void {
    type Username = Tagged<string, 'Username'>;

    const username = 'Alice' as Username;

    assertTypeIs<typeof username, Username>(IS_TRUE);
  }

  @Should('allow sub-typing')
  [TestNames.new](): void {
    type Username = Tagged<string, 'Username'>;
    type Email = Tagged<Username, 'Email'>;

    const email = 'Alice' as Email;
    const username: Username = email;

    assertTypeIs<typeof username, Username>(IS_TRUE);
  }

  @Should('fail assigned by type assignment')
  [TestNames.new](): void {
    type Username = Tagged<string, 'Username'>;

    // @ts-expect-error Requires type assertion to assign a Tagged type
    const _username: Username = 'Alice';
  }

  @Should('fail assigning a supertype to a subtype')
  [TestNames.new](): void {
    type Username = Tagged<string, 'Username'>;
    type Email = Tagged<Username, 'Email'>;

    const username = 'Alice' as Username;
    // @ts-expect-error Cannot assign a supertype to a subtype without type assertion
    const _email: Email = username;
  }

  @Should('allow metadata')
  [TestNames.new](): void {
    type UserId = Tagged<string, 'User', { name: string; email: string }>;
    type AdminId = Tagged<UserId, 'Admin', { roles: string[] }>;

    assertTypeHas<UserId, string>(IS_TRUE);
    assertTypeHas<AdminId, UserId>(IS_TRUE);
    assertTypeHas<
      ExtractTaggedMetadata<AdminId, 'User'>,
      { name: string; email: string }
    >(IS_TRUE);
    assertTypeHas<ExtractTaggedMetadata<AdminId, 'Admin'>, { roles: string[] }>(
      IS_TRUE,
    );
  }

  @Should('widen to the untagged type')
  [TestNames.new](): void {
    type Username = Tagged<string, 'Username'>;

    assertTypeIs<Widen<Username>, string>(IS_TRUE);
  }
}
