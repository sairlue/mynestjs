import { IsNotEmpty, IsNumber, IsOptional } from "class-validator";
export class CreateItemDto {
    @IsNotEmpty()
    name!: string;

    @IsNotEmpty()
    description!: string;

    @IsOptional()
    @IsNumber()
    price!: number;

}
