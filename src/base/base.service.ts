import { Repository, DeepPartial, FindOneOptions, ObjectLiteral } from 'typeorm';

export abstract class BaseService<T extends ObjectLiteral> {
    protected constructor(protected readonly repository: Repository<T>) { }

    create(data: DeepPartial<T>): Promise<T> {
        const entity = this.repository.create(data);
        return this.repository.save(entity);
    }

    findAll(): Promise<T[]> {
        return this.repository.find();
    }

    findOne(options: FindOneOptions<T>): Promise<T | null> {
        return this.repository.findOne(options);
    }

    async update(id: string | number, data: DeepPartial<T>): Promise<T | null> {
        await this.repository.update(id, data as any);
        return this.findOne({ where: { id } as any });
    }

    delete(id: string | number): Promise<void> {
        return this.repository.delete(id).then(() => undefined);
    }
}
