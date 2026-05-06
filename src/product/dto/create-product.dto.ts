import { IsNotEmpty, IsNumber, IsString, IsBoolean } from 'class-validator';
export class CreateProductDto {
    @IsNotEmpty()
    name!: string;

    @IsNotEmpty()
    description!: string;

    @IsNotEmpty()
    @IsNumber()
    price!: number;

    @IsNotEmpty()
    @IsNumber()
    qty!: number;

    @IsNotEmpty()
    @IsBoolean()
    status!: boolean;
}
