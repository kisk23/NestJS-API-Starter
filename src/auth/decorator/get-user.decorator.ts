import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const GetUser = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;

    if (!user) {
      throw new Error(
        'No authenticated user found on request. Did you forget AuthGuard("jwt")?',
      );
    }

    return data ? user[data] : user;
  },
);
