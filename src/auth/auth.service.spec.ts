import { NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test, TestingModule } from '@nestjs/testing';
import * as bcrypt from 'bcrypt';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';

describe('AuthService', () => {
  let service: AuthService;

  const usersService = {
    findByEmail: jest.fn(),
  };

  const jwtService = {
    signAsync: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: usersService },
        { provide: JwtService, useValue: jwtService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('returns a signed access token on login', async () => {
    jwtService.signAsync.mockResolvedValue('signed-token');

    await expect(
      service.login({ id: 3, email: 'user@example.com' }),
    ).resolves.toEqual({
      access_token: 'signed-token',
    });

    expect(jwtService.signAsync).toHaveBeenCalledWith({
      email: 'user@example.com',
      sub: 3,
    });
  });

  it('returns the user without password when credentials are valid', async () => {
    const hash = await bcrypt.hash('secret123', 10);
    usersService.findByEmail.mockResolvedValue({
      id: 1,
      email: 'user@example.com',
      name: 'User',
      password: hash,
      isActive: true,
    });

    await expect(
      service.validateUser('user@example.com', 'secret123'),
    ).resolves.toEqual({
      id: 1,
      email: 'user@example.com',
      name: 'User',
      isActive: true,
    });
  });

  it('returns false when the email does not exist', async () => {
    usersService.findByEmail.mockRejectedValue(new NotFoundException());

    await expect(
      service.validateUser('missing@example.com', 'secret123'),
    ).resolves.toBe(false);
  });
});
