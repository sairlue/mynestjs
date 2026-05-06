import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;

  const authService = {
    login: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: authService }],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('returns the auth service login response', async () => {
    authService.login.mockResolvedValue({ access_token: 'signed-token' });

    await expect(
      controller.login({
        user: {
          id: 1,
          email: 'user@example.com',
        },
      } as any),
    ).resolves.toEqual({
      access_token: 'signed-token',
    });

    expect(authService.login).toHaveBeenCalledWith({
      id: 1,
      email: 'user@example.com',
    });
  });
});
