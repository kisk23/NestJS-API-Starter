import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class AuthDto {
  @IsNotEmpty()
  @IsEmail()
  email: string;
  @IsNotEmpty()
  @IsString()
  password: string;
}
//  Using a class for DTOs does NOT affect how your API works

// You are not adding any logic inside the class — it is just a container for data.

// So:

// It does not change your routes

// It does not change your service logic

// It does not change how your request body looks

// The only difference is:

// ✔ NestJS can now validate your input
// ✔ class-validator can now check your fields
// ❌ interfaces cannot do that
