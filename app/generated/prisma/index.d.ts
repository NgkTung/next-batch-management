
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Supplier
 * 
 */
export type Supplier = $Result.DefaultSelection<Prisma.$SupplierPayload>
/**
 * Model Product
 * 
 */
export type Product = $Result.DefaultSelection<Prisma.$ProductPayload>
/**
 * Model Batch
 * 
 */
export type Batch = $Result.DefaultSelection<Prisma.$BatchPayload>
/**
 * Model QC_Inspection
 * 
 */
export type QC_Inspection = $Result.DefaultSelection<Prisma.$QC_InspectionPayload>
/**
 * Model Inventory
 * 
 */
export type Inventory = $Result.DefaultSelection<Prisma.$InventoryPayload>
/**
 * Model Storage_Location
 * 
 */
export type Storage_Location = $Result.DefaultSelection<Prisma.$Storage_LocationPayload>
/**
 * Model Customer
 * 
 */
export type Customer = $Result.DefaultSelection<Prisma.$CustomerPayload>
/**
 * Model Export_Order
 * 
 */
export type Export_Order = $Result.DefaultSelection<Prisma.$Export_OrderPayload>
/**
 * Model Order_Item
 * 
 */
export type Order_Item = $Result.DefaultSelection<Prisma.$Order_ItemPayload>
/**
 * Model Shipment
 * 
 */
export type Shipment = $Result.DefaultSelection<Prisma.$ShipmentPayload>
/**
 * Model Export_Document
 * 
 */
export type Export_Document = $Result.DefaultSelection<Prisma.$Export_DocumentPayload>
/**
 * Model Role
 * 
 */
export type Role = $Result.DefaultSelection<Prisma.$RolePayload>
/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Suppliers
 * const suppliers = await prisma.supplier.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Suppliers
   * const suppliers = await prisma.supplier.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.supplier`: Exposes CRUD operations for the **Supplier** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Suppliers
    * const suppliers = await prisma.supplier.findMany()
    * ```
    */
  get supplier(): Prisma.SupplierDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.product`: Exposes CRUD operations for the **Product** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Products
    * const products = await prisma.product.findMany()
    * ```
    */
  get product(): Prisma.ProductDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.batch`: Exposes CRUD operations for the **Batch** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Batches
    * const batches = await prisma.batch.findMany()
    * ```
    */
  get batch(): Prisma.BatchDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.qC_Inspection`: Exposes CRUD operations for the **QC_Inspection** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more QC_Inspections
    * const qC_Inspections = await prisma.qC_Inspection.findMany()
    * ```
    */
  get qC_Inspection(): Prisma.QC_InspectionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.inventory`: Exposes CRUD operations for the **Inventory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Inventories
    * const inventories = await prisma.inventory.findMany()
    * ```
    */
  get inventory(): Prisma.InventoryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.storage_Location`: Exposes CRUD operations for the **Storage_Location** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Storage_Locations
    * const storage_Locations = await prisma.storage_Location.findMany()
    * ```
    */
  get storage_Location(): Prisma.Storage_LocationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.customer`: Exposes CRUD operations for the **Customer** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Customers
    * const customers = await prisma.customer.findMany()
    * ```
    */
  get customer(): Prisma.CustomerDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.export_Order`: Exposes CRUD operations for the **Export_Order** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Export_Orders
    * const export_Orders = await prisma.export_Order.findMany()
    * ```
    */
  get export_Order(): Prisma.Export_OrderDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.order_Item`: Exposes CRUD operations for the **Order_Item** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Order_Items
    * const order_Items = await prisma.order_Item.findMany()
    * ```
    */
  get order_Item(): Prisma.Order_ItemDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.shipment`: Exposes CRUD operations for the **Shipment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Shipments
    * const shipments = await prisma.shipment.findMany()
    * ```
    */
  get shipment(): Prisma.ShipmentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.export_Document`: Exposes CRUD operations for the **Export_Document** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Export_Documents
    * const export_Documents = await prisma.export_Document.findMany()
    * ```
    */
  get export_Document(): Prisma.Export_DocumentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.role`: Exposes CRUD operations for the **Role** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Roles
    * const roles = await prisma.role.findMany()
    * ```
    */
  get role(): Prisma.RoleDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.0.1
   * Query Engine version: f09f2815f091dbba658cdcd2264306d88bb5bda6
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Supplier: 'Supplier',
    Product: 'Product',
    Batch: 'Batch',
    QC_Inspection: 'QC_Inspection',
    Inventory: 'Inventory',
    Storage_Location: 'Storage_Location',
    Customer: 'Customer',
    Export_Order: 'Export_Order',
    Order_Item: 'Order_Item',
    Shipment: 'Shipment',
    Export_Document: 'Export_Document',
    Role: 'Role',
    User: 'User'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "supplier" | "product" | "batch" | "qC_Inspection" | "inventory" | "storage_Location" | "customer" | "export_Order" | "order_Item" | "shipment" | "export_Document" | "role" | "user"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Supplier: {
        payload: Prisma.$SupplierPayload<ExtArgs>
        fields: Prisma.SupplierFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SupplierFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplierPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SupplierFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplierPayload>
          }
          findFirst: {
            args: Prisma.SupplierFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplierPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SupplierFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplierPayload>
          }
          findMany: {
            args: Prisma.SupplierFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplierPayload>[]
          }
          create: {
            args: Prisma.SupplierCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplierPayload>
          }
          createMany: {
            args: Prisma.SupplierCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.SupplierDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplierPayload>
          }
          update: {
            args: Prisma.SupplierUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplierPayload>
          }
          deleteMany: {
            args: Prisma.SupplierDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SupplierUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.SupplierUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplierPayload>
          }
          aggregate: {
            args: Prisma.SupplierAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSupplier>
          }
          groupBy: {
            args: Prisma.SupplierGroupByArgs<ExtArgs>
            result: $Utils.Optional<SupplierGroupByOutputType>[]
          }
          count: {
            args: Prisma.SupplierCountArgs<ExtArgs>
            result: $Utils.Optional<SupplierCountAggregateOutputType> | number
          }
        }
      }
      Product: {
        payload: Prisma.$ProductPayload<ExtArgs>
        fields: Prisma.ProductFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          findFirst: {
            args: Prisma.ProductFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          findMany: {
            args: Prisma.ProductFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          create: {
            args: Prisma.ProductCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          createMany: {
            args: Prisma.ProductCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.ProductDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          update: {
            args: Prisma.ProductUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          deleteMany: {
            args: Prisma.ProductDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ProductUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          aggregate: {
            args: Prisma.ProductAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProduct>
          }
          groupBy: {
            args: Prisma.ProductGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductCountArgs<ExtArgs>
            result: $Utils.Optional<ProductCountAggregateOutputType> | number
          }
        }
      }
      Batch: {
        payload: Prisma.$BatchPayload<ExtArgs>
        fields: Prisma.BatchFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BatchFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BatchFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>
          }
          findFirst: {
            args: Prisma.BatchFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BatchFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>
          }
          findMany: {
            args: Prisma.BatchFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>[]
          }
          create: {
            args: Prisma.BatchCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>
          }
          createMany: {
            args: Prisma.BatchCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.BatchDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>
          }
          update: {
            args: Prisma.BatchUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>
          }
          deleteMany: {
            args: Prisma.BatchDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BatchUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.BatchUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>
          }
          aggregate: {
            args: Prisma.BatchAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBatch>
          }
          groupBy: {
            args: Prisma.BatchGroupByArgs<ExtArgs>
            result: $Utils.Optional<BatchGroupByOutputType>[]
          }
          count: {
            args: Prisma.BatchCountArgs<ExtArgs>
            result: $Utils.Optional<BatchCountAggregateOutputType> | number
          }
        }
      }
      QC_Inspection: {
        payload: Prisma.$QC_InspectionPayload<ExtArgs>
        fields: Prisma.QC_InspectionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.QC_InspectionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QC_InspectionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.QC_InspectionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QC_InspectionPayload>
          }
          findFirst: {
            args: Prisma.QC_InspectionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QC_InspectionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.QC_InspectionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QC_InspectionPayload>
          }
          findMany: {
            args: Prisma.QC_InspectionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QC_InspectionPayload>[]
          }
          create: {
            args: Prisma.QC_InspectionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QC_InspectionPayload>
          }
          createMany: {
            args: Prisma.QC_InspectionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.QC_InspectionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QC_InspectionPayload>
          }
          update: {
            args: Prisma.QC_InspectionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QC_InspectionPayload>
          }
          deleteMany: {
            args: Prisma.QC_InspectionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.QC_InspectionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.QC_InspectionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QC_InspectionPayload>
          }
          aggregate: {
            args: Prisma.QC_InspectionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateQC_Inspection>
          }
          groupBy: {
            args: Prisma.QC_InspectionGroupByArgs<ExtArgs>
            result: $Utils.Optional<QC_InspectionGroupByOutputType>[]
          }
          count: {
            args: Prisma.QC_InspectionCountArgs<ExtArgs>
            result: $Utils.Optional<QC_InspectionCountAggregateOutputType> | number
          }
        }
      }
      Inventory: {
        payload: Prisma.$InventoryPayload<ExtArgs>
        fields: Prisma.InventoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InventoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InventoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryPayload>
          }
          findFirst: {
            args: Prisma.InventoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InventoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryPayload>
          }
          findMany: {
            args: Prisma.InventoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryPayload>[]
          }
          create: {
            args: Prisma.InventoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryPayload>
          }
          createMany: {
            args: Prisma.InventoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.InventoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryPayload>
          }
          update: {
            args: Prisma.InventoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryPayload>
          }
          deleteMany: {
            args: Prisma.InventoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InventoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.InventoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryPayload>
          }
          aggregate: {
            args: Prisma.InventoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInventory>
          }
          groupBy: {
            args: Prisma.InventoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<InventoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.InventoryCountArgs<ExtArgs>
            result: $Utils.Optional<InventoryCountAggregateOutputType> | number
          }
        }
      }
      Storage_Location: {
        payload: Prisma.$Storage_LocationPayload<ExtArgs>
        fields: Prisma.Storage_LocationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.Storage_LocationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Storage_LocationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.Storage_LocationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Storage_LocationPayload>
          }
          findFirst: {
            args: Prisma.Storage_LocationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Storage_LocationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.Storage_LocationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Storage_LocationPayload>
          }
          findMany: {
            args: Prisma.Storage_LocationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Storage_LocationPayload>[]
          }
          create: {
            args: Prisma.Storage_LocationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Storage_LocationPayload>
          }
          createMany: {
            args: Prisma.Storage_LocationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.Storage_LocationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Storage_LocationPayload>
          }
          update: {
            args: Prisma.Storage_LocationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Storage_LocationPayload>
          }
          deleteMany: {
            args: Prisma.Storage_LocationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.Storage_LocationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.Storage_LocationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Storage_LocationPayload>
          }
          aggregate: {
            args: Prisma.Storage_LocationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStorage_Location>
          }
          groupBy: {
            args: Prisma.Storage_LocationGroupByArgs<ExtArgs>
            result: $Utils.Optional<Storage_LocationGroupByOutputType>[]
          }
          count: {
            args: Prisma.Storage_LocationCountArgs<ExtArgs>
            result: $Utils.Optional<Storage_LocationCountAggregateOutputType> | number
          }
        }
      }
      Customer: {
        payload: Prisma.$CustomerPayload<ExtArgs>
        fields: Prisma.CustomerFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CustomerFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CustomerFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerPayload>
          }
          findFirst: {
            args: Prisma.CustomerFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CustomerFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerPayload>
          }
          findMany: {
            args: Prisma.CustomerFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerPayload>[]
          }
          create: {
            args: Prisma.CustomerCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerPayload>
          }
          createMany: {
            args: Prisma.CustomerCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.CustomerDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerPayload>
          }
          update: {
            args: Prisma.CustomerUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerPayload>
          }
          deleteMany: {
            args: Prisma.CustomerDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CustomerUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CustomerUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerPayload>
          }
          aggregate: {
            args: Prisma.CustomerAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCustomer>
          }
          groupBy: {
            args: Prisma.CustomerGroupByArgs<ExtArgs>
            result: $Utils.Optional<CustomerGroupByOutputType>[]
          }
          count: {
            args: Prisma.CustomerCountArgs<ExtArgs>
            result: $Utils.Optional<CustomerCountAggregateOutputType> | number
          }
        }
      }
      Export_Order: {
        payload: Prisma.$Export_OrderPayload<ExtArgs>
        fields: Prisma.Export_OrderFieldRefs
        operations: {
          findUnique: {
            args: Prisma.Export_OrderFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Export_OrderPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.Export_OrderFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Export_OrderPayload>
          }
          findFirst: {
            args: Prisma.Export_OrderFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Export_OrderPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.Export_OrderFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Export_OrderPayload>
          }
          findMany: {
            args: Prisma.Export_OrderFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Export_OrderPayload>[]
          }
          create: {
            args: Prisma.Export_OrderCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Export_OrderPayload>
          }
          createMany: {
            args: Prisma.Export_OrderCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.Export_OrderDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Export_OrderPayload>
          }
          update: {
            args: Prisma.Export_OrderUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Export_OrderPayload>
          }
          deleteMany: {
            args: Prisma.Export_OrderDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.Export_OrderUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.Export_OrderUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Export_OrderPayload>
          }
          aggregate: {
            args: Prisma.Export_OrderAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateExport_Order>
          }
          groupBy: {
            args: Prisma.Export_OrderGroupByArgs<ExtArgs>
            result: $Utils.Optional<Export_OrderGroupByOutputType>[]
          }
          count: {
            args: Prisma.Export_OrderCountArgs<ExtArgs>
            result: $Utils.Optional<Export_OrderCountAggregateOutputType> | number
          }
        }
      }
      Order_Item: {
        payload: Prisma.$Order_ItemPayload<ExtArgs>
        fields: Prisma.Order_ItemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.Order_ItemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Order_ItemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.Order_ItemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Order_ItemPayload>
          }
          findFirst: {
            args: Prisma.Order_ItemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Order_ItemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.Order_ItemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Order_ItemPayload>
          }
          findMany: {
            args: Prisma.Order_ItemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Order_ItemPayload>[]
          }
          create: {
            args: Prisma.Order_ItemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Order_ItemPayload>
          }
          createMany: {
            args: Prisma.Order_ItemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.Order_ItemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Order_ItemPayload>
          }
          update: {
            args: Prisma.Order_ItemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Order_ItemPayload>
          }
          deleteMany: {
            args: Prisma.Order_ItemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.Order_ItemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.Order_ItemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Order_ItemPayload>
          }
          aggregate: {
            args: Prisma.Order_ItemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrder_Item>
          }
          groupBy: {
            args: Prisma.Order_ItemGroupByArgs<ExtArgs>
            result: $Utils.Optional<Order_ItemGroupByOutputType>[]
          }
          count: {
            args: Prisma.Order_ItemCountArgs<ExtArgs>
            result: $Utils.Optional<Order_ItemCountAggregateOutputType> | number
          }
        }
      }
      Shipment: {
        payload: Prisma.$ShipmentPayload<ExtArgs>
        fields: Prisma.ShipmentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ShipmentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ShipmentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentPayload>
          }
          findFirst: {
            args: Prisma.ShipmentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ShipmentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentPayload>
          }
          findMany: {
            args: Prisma.ShipmentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentPayload>[]
          }
          create: {
            args: Prisma.ShipmentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentPayload>
          }
          createMany: {
            args: Prisma.ShipmentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.ShipmentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentPayload>
          }
          update: {
            args: Prisma.ShipmentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentPayload>
          }
          deleteMany: {
            args: Prisma.ShipmentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ShipmentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ShipmentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentPayload>
          }
          aggregate: {
            args: Prisma.ShipmentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateShipment>
          }
          groupBy: {
            args: Prisma.ShipmentGroupByArgs<ExtArgs>
            result: $Utils.Optional<ShipmentGroupByOutputType>[]
          }
          count: {
            args: Prisma.ShipmentCountArgs<ExtArgs>
            result: $Utils.Optional<ShipmentCountAggregateOutputType> | number
          }
        }
      }
      Export_Document: {
        payload: Prisma.$Export_DocumentPayload<ExtArgs>
        fields: Prisma.Export_DocumentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.Export_DocumentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Export_DocumentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.Export_DocumentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Export_DocumentPayload>
          }
          findFirst: {
            args: Prisma.Export_DocumentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Export_DocumentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.Export_DocumentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Export_DocumentPayload>
          }
          findMany: {
            args: Prisma.Export_DocumentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Export_DocumentPayload>[]
          }
          create: {
            args: Prisma.Export_DocumentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Export_DocumentPayload>
          }
          createMany: {
            args: Prisma.Export_DocumentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.Export_DocumentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Export_DocumentPayload>
          }
          update: {
            args: Prisma.Export_DocumentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Export_DocumentPayload>
          }
          deleteMany: {
            args: Prisma.Export_DocumentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.Export_DocumentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.Export_DocumentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$Export_DocumentPayload>
          }
          aggregate: {
            args: Prisma.Export_DocumentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateExport_Document>
          }
          groupBy: {
            args: Prisma.Export_DocumentGroupByArgs<ExtArgs>
            result: $Utils.Optional<Export_DocumentGroupByOutputType>[]
          }
          count: {
            args: Prisma.Export_DocumentCountArgs<ExtArgs>
            result: $Utils.Optional<Export_DocumentCountAggregateOutputType> | number
          }
        }
      }
      Role: {
        payload: Prisma.$RolePayload<ExtArgs>
        fields: Prisma.RoleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RoleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RoleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          findFirst: {
            args: Prisma.RoleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RoleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          findMany: {
            args: Prisma.RoleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>[]
          }
          create: {
            args: Prisma.RoleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          createMany: {
            args: Prisma.RoleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.RoleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          update: {
            args: Prisma.RoleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          deleteMany: {
            args: Prisma.RoleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RoleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.RoleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          aggregate: {
            args: Prisma.RoleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRole>
          }
          groupBy: {
            args: Prisma.RoleGroupByArgs<ExtArgs>
            result: $Utils.Optional<RoleGroupByOutputType>[]
          }
          count: {
            args: Prisma.RoleCountArgs<ExtArgs>
            result: $Utils.Optional<RoleCountAggregateOutputType> | number
          }
        }
      }
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    supplier?: SupplierOmit
    product?: ProductOmit
    batch?: BatchOmit
    qC_Inspection?: QC_InspectionOmit
    inventory?: InventoryOmit
    storage_Location?: Storage_LocationOmit
    customer?: CustomerOmit
    export_Order?: Export_OrderOmit
    order_Item?: Order_ItemOmit
    shipment?: ShipmentOmit
    export_Document?: Export_DocumentOmit
    role?: RoleOmit
    user?: UserOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type SupplierCountOutputType
   */

  export type SupplierCountOutputType = {
    batches: number
  }

  export type SupplierCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    batches?: boolean | SupplierCountOutputTypeCountBatchesArgs
  }

  // Custom InputTypes
  /**
   * SupplierCountOutputType without action
   */
  export type SupplierCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupplierCountOutputType
     */
    select?: SupplierCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SupplierCountOutputType without action
   */
  export type SupplierCountOutputTypeCountBatchesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BatchWhereInput
  }


  /**
   * Count Type ProductCountOutputType
   */

  export type ProductCountOutputType = {
    batches: number
    order_items: number
  }

  export type ProductCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    batches?: boolean | ProductCountOutputTypeCountBatchesArgs
    order_items?: boolean | ProductCountOutputTypeCountOrder_itemsArgs
  }

  // Custom InputTypes
  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductCountOutputType
     */
    select?: ProductCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountBatchesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BatchWhereInput
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountOrder_itemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: Order_ItemWhereInput
  }


  /**
   * Count Type BatchCountOutputType
   */

  export type BatchCountOutputType = {
    qc_inspections: number
  }

  export type BatchCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    qc_inspections?: boolean | BatchCountOutputTypeCountQc_inspectionsArgs
  }

  // Custom InputTypes
  /**
   * BatchCountOutputType without action
   */
  export type BatchCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BatchCountOutputType
     */
    select?: BatchCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * BatchCountOutputType without action
   */
  export type BatchCountOutputTypeCountQc_inspectionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: QC_InspectionWhereInput
  }


  /**
   * Count Type Storage_LocationCountOutputType
   */

  export type Storage_LocationCountOutputType = {
    inventories: number
  }

  export type Storage_LocationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    inventories?: boolean | Storage_LocationCountOutputTypeCountInventoriesArgs
  }

  // Custom InputTypes
  /**
   * Storage_LocationCountOutputType without action
   */
  export type Storage_LocationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Storage_LocationCountOutputType
     */
    select?: Storage_LocationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * Storage_LocationCountOutputType without action
   */
  export type Storage_LocationCountOutputTypeCountInventoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InventoryWhereInput
  }


  /**
   * Count Type CustomerCountOutputType
   */

  export type CustomerCountOutputType = {
    orders: number
  }

  export type CustomerCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    orders?: boolean | CustomerCountOutputTypeCountOrdersArgs
  }

  // Custom InputTypes
  /**
   * CustomerCountOutputType without action
   */
  export type CustomerCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CustomerCountOutputType
     */
    select?: CustomerCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CustomerCountOutputType without action
   */
  export type CustomerCountOutputTypeCountOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: Export_OrderWhereInput
  }


  /**
   * Count Type Export_OrderCountOutputType
   */

  export type Export_OrderCountOutputType = {
    items: number
    shipments: number
  }

  export type Export_OrderCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    items?: boolean | Export_OrderCountOutputTypeCountItemsArgs
    shipments?: boolean | Export_OrderCountOutputTypeCountShipmentsArgs
  }

  // Custom InputTypes
  /**
   * Export_OrderCountOutputType without action
   */
  export type Export_OrderCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_OrderCountOutputType
     */
    select?: Export_OrderCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * Export_OrderCountOutputType without action
   */
  export type Export_OrderCountOutputTypeCountItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: Order_ItemWhereInput
  }

  /**
   * Export_OrderCountOutputType without action
   */
  export type Export_OrderCountOutputTypeCountShipmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShipmentWhereInput
  }


  /**
   * Count Type ShipmentCountOutputType
   */

  export type ShipmentCountOutputType = {
    documents: number
  }

  export type ShipmentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    documents?: boolean | ShipmentCountOutputTypeCountDocumentsArgs
  }

  // Custom InputTypes
  /**
   * ShipmentCountOutputType without action
   */
  export type ShipmentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentCountOutputType
     */
    select?: ShipmentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ShipmentCountOutputType without action
   */
  export type ShipmentCountOutputTypeCountDocumentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: Export_DocumentWhereInput
  }


  /**
   * Count Type RoleCountOutputType
   */

  export type RoleCountOutputType = {
    users: number
  }

  export type RoleCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | RoleCountOutputTypeCountUsersArgs
  }

  // Custom InputTypes
  /**
   * RoleCountOutputType without action
   */
  export type RoleCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoleCountOutputType
     */
    select?: RoleCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RoleCountOutputType without action
   */
  export type RoleCountOutputTypeCountUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    qc_inspections: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    qc_inspections?: boolean | UserCountOutputTypeCountQc_inspectionsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountQc_inspectionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: QC_InspectionWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Supplier
   */

  export type AggregateSupplier = {
    _count: SupplierCountAggregateOutputType | null
    _avg: SupplierAvgAggregateOutputType | null
    _sum: SupplierSumAggregateOutputType | null
    _min: SupplierMinAggregateOutputType | null
    _max: SupplierMaxAggregateOutputType | null
  }

  export type SupplierAvgAggregateOutputType = {
    Supplier_ID: number | null
  }

  export type SupplierSumAggregateOutputType = {
    Supplier_ID: number | null
  }

  export type SupplierMinAggregateOutputType = {
    Supplier_ID: number | null
    Supplier_Name: string | null
    Address: string | null
    Phone: string | null
    Status: string | null
  }

  export type SupplierMaxAggregateOutputType = {
    Supplier_ID: number | null
    Supplier_Name: string | null
    Address: string | null
    Phone: string | null
    Status: string | null
  }

  export type SupplierCountAggregateOutputType = {
    Supplier_ID: number
    Supplier_Name: number
    Address: number
    Phone: number
    Status: number
    _all: number
  }


  export type SupplierAvgAggregateInputType = {
    Supplier_ID?: true
  }

  export type SupplierSumAggregateInputType = {
    Supplier_ID?: true
  }

  export type SupplierMinAggregateInputType = {
    Supplier_ID?: true
    Supplier_Name?: true
    Address?: true
    Phone?: true
    Status?: true
  }

  export type SupplierMaxAggregateInputType = {
    Supplier_ID?: true
    Supplier_Name?: true
    Address?: true
    Phone?: true
    Status?: true
  }

  export type SupplierCountAggregateInputType = {
    Supplier_ID?: true
    Supplier_Name?: true
    Address?: true
    Phone?: true
    Status?: true
    _all?: true
  }

  export type SupplierAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Supplier to aggregate.
     */
    where?: SupplierWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Suppliers to fetch.
     */
    orderBy?: SupplierOrderByWithRelationInput | SupplierOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SupplierWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Suppliers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Suppliers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Suppliers
    **/
    _count?: true | SupplierCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SupplierAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SupplierSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SupplierMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SupplierMaxAggregateInputType
  }

  export type GetSupplierAggregateType<T extends SupplierAggregateArgs> = {
        [P in keyof T & keyof AggregateSupplier]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSupplier[P]>
      : GetScalarType<T[P], AggregateSupplier[P]>
  }




  export type SupplierGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SupplierWhereInput
    orderBy?: SupplierOrderByWithAggregationInput | SupplierOrderByWithAggregationInput[]
    by: SupplierScalarFieldEnum[] | SupplierScalarFieldEnum
    having?: SupplierScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SupplierCountAggregateInputType | true
    _avg?: SupplierAvgAggregateInputType
    _sum?: SupplierSumAggregateInputType
    _min?: SupplierMinAggregateInputType
    _max?: SupplierMaxAggregateInputType
  }

  export type SupplierGroupByOutputType = {
    Supplier_ID: number
    Supplier_Name: string
    Address: string | null
    Phone: string | null
    Status: string
    _count: SupplierCountAggregateOutputType | null
    _avg: SupplierAvgAggregateOutputType | null
    _sum: SupplierSumAggregateOutputType | null
    _min: SupplierMinAggregateOutputType | null
    _max: SupplierMaxAggregateOutputType | null
  }

  type GetSupplierGroupByPayload<T extends SupplierGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SupplierGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SupplierGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SupplierGroupByOutputType[P]>
            : GetScalarType<T[P], SupplierGroupByOutputType[P]>
        }
      >
    >


  export type SupplierSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    Supplier_ID?: boolean
    Supplier_Name?: boolean
    Address?: boolean
    Phone?: boolean
    Status?: boolean
    batches?: boolean | Supplier$batchesArgs<ExtArgs>
    _count?: boolean | SupplierCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["supplier"]>



  export type SupplierSelectScalar = {
    Supplier_ID?: boolean
    Supplier_Name?: boolean
    Address?: boolean
    Phone?: boolean
    Status?: boolean
  }

  export type SupplierOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"Supplier_ID" | "Supplier_Name" | "Address" | "Phone" | "Status", ExtArgs["result"]["supplier"]>
  export type SupplierInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    batches?: boolean | Supplier$batchesArgs<ExtArgs>
    _count?: boolean | SupplierCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $SupplierPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Supplier"
    objects: {
      batches: Prisma.$BatchPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      Supplier_ID: number
      Supplier_Name: string
      Address: string | null
      Phone: string | null
      Status: string
    }, ExtArgs["result"]["supplier"]>
    composites: {}
  }

  type SupplierGetPayload<S extends boolean | null | undefined | SupplierDefaultArgs> = $Result.GetResult<Prisma.$SupplierPayload, S>

  type SupplierCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SupplierFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SupplierCountAggregateInputType | true
    }

  export interface SupplierDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Supplier'], meta: { name: 'Supplier' } }
    /**
     * Find zero or one Supplier that matches the filter.
     * @param {SupplierFindUniqueArgs} args - Arguments to find a Supplier
     * @example
     * // Get one Supplier
     * const supplier = await prisma.supplier.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SupplierFindUniqueArgs>(args: SelectSubset<T, SupplierFindUniqueArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Supplier that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SupplierFindUniqueOrThrowArgs} args - Arguments to find a Supplier
     * @example
     * // Get one Supplier
     * const supplier = await prisma.supplier.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SupplierFindUniqueOrThrowArgs>(args: SelectSubset<T, SupplierFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Supplier that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupplierFindFirstArgs} args - Arguments to find a Supplier
     * @example
     * // Get one Supplier
     * const supplier = await prisma.supplier.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SupplierFindFirstArgs>(args?: SelectSubset<T, SupplierFindFirstArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Supplier that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupplierFindFirstOrThrowArgs} args - Arguments to find a Supplier
     * @example
     * // Get one Supplier
     * const supplier = await prisma.supplier.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SupplierFindFirstOrThrowArgs>(args?: SelectSubset<T, SupplierFindFirstOrThrowArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Suppliers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupplierFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Suppliers
     * const suppliers = await prisma.supplier.findMany()
     * 
     * // Get first 10 Suppliers
     * const suppliers = await prisma.supplier.findMany({ take: 10 })
     * 
     * // Only select the `Supplier_ID`
     * const supplierWithSupplier_IDOnly = await prisma.supplier.findMany({ select: { Supplier_ID: true } })
     * 
     */
    findMany<T extends SupplierFindManyArgs>(args?: SelectSubset<T, SupplierFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Supplier.
     * @param {SupplierCreateArgs} args - Arguments to create a Supplier.
     * @example
     * // Create one Supplier
     * const Supplier = await prisma.supplier.create({
     *   data: {
     *     // ... data to create a Supplier
     *   }
     * })
     * 
     */
    create<T extends SupplierCreateArgs>(args: SelectSubset<T, SupplierCreateArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Suppliers.
     * @param {SupplierCreateManyArgs} args - Arguments to create many Suppliers.
     * @example
     * // Create many Suppliers
     * const supplier = await prisma.supplier.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SupplierCreateManyArgs>(args?: SelectSubset<T, SupplierCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Supplier.
     * @param {SupplierDeleteArgs} args - Arguments to delete one Supplier.
     * @example
     * // Delete one Supplier
     * const Supplier = await prisma.supplier.delete({
     *   where: {
     *     // ... filter to delete one Supplier
     *   }
     * })
     * 
     */
    delete<T extends SupplierDeleteArgs>(args: SelectSubset<T, SupplierDeleteArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Supplier.
     * @param {SupplierUpdateArgs} args - Arguments to update one Supplier.
     * @example
     * // Update one Supplier
     * const supplier = await prisma.supplier.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SupplierUpdateArgs>(args: SelectSubset<T, SupplierUpdateArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Suppliers.
     * @param {SupplierDeleteManyArgs} args - Arguments to filter Suppliers to delete.
     * @example
     * // Delete a few Suppliers
     * const { count } = await prisma.supplier.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SupplierDeleteManyArgs>(args?: SelectSubset<T, SupplierDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Suppliers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupplierUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Suppliers
     * const supplier = await prisma.supplier.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SupplierUpdateManyArgs>(args: SelectSubset<T, SupplierUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Supplier.
     * @param {SupplierUpsertArgs} args - Arguments to update or create a Supplier.
     * @example
     * // Update or create a Supplier
     * const supplier = await prisma.supplier.upsert({
     *   create: {
     *     // ... data to create a Supplier
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Supplier we want to update
     *   }
     * })
     */
    upsert<T extends SupplierUpsertArgs>(args: SelectSubset<T, SupplierUpsertArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Suppliers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupplierCountArgs} args - Arguments to filter Suppliers to count.
     * @example
     * // Count the number of Suppliers
     * const count = await prisma.supplier.count({
     *   where: {
     *     // ... the filter for the Suppliers we want to count
     *   }
     * })
    **/
    count<T extends SupplierCountArgs>(
      args?: Subset<T, SupplierCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SupplierCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Supplier.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupplierAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SupplierAggregateArgs>(args: Subset<T, SupplierAggregateArgs>): Prisma.PrismaPromise<GetSupplierAggregateType<T>>

    /**
     * Group by Supplier.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupplierGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SupplierGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SupplierGroupByArgs['orderBy'] }
        : { orderBy?: SupplierGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SupplierGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSupplierGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Supplier model
   */
  readonly fields: SupplierFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Supplier.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SupplierClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    batches<T extends Supplier$batchesArgs<ExtArgs> = {}>(args?: Subset<T, Supplier$batchesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Supplier model
   */
  interface SupplierFieldRefs {
    readonly Supplier_ID: FieldRef<"Supplier", 'Int'>
    readonly Supplier_Name: FieldRef<"Supplier", 'String'>
    readonly Address: FieldRef<"Supplier", 'String'>
    readonly Phone: FieldRef<"Supplier", 'String'>
    readonly Status: FieldRef<"Supplier", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Supplier findUnique
   */
  export type SupplierFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    /**
     * Filter, which Supplier to fetch.
     */
    where: SupplierWhereUniqueInput
  }

  /**
   * Supplier findUniqueOrThrow
   */
  export type SupplierFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    /**
     * Filter, which Supplier to fetch.
     */
    where: SupplierWhereUniqueInput
  }

  /**
   * Supplier findFirst
   */
  export type SupplierFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    /**
     * Filter, which Supplier to fetch.
     */
    where?: SupplierWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Suppliers to fetch.
     */
    orderBy?: SupplierOrderByWithRelationInput | SupplierOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Suppliers.
     */
    cursor?: SupplierWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Suppliers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Suppliers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Suppliers.
     */
    distinct?: SupplierScalarFieldEnum | SupplierScalarFieldEnum[]
  }

  /**
   * Supplier findFirstOrThrow
   */
  export type SupplierFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    /**
     * Filter, which Supplier to fetch.
     */
    where?: SupplierWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Suppliers to fetch.
     */
    orderBy?: SupplierOrderByWithRelationInput | SupplierOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Suppliers.
     */
    cursor?: SupplierWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Suppliers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Suppliers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Suppliers.
     */
    distinct?: SupplierScalarFieldEnum | SupplierScalarFieldEnum[]
  }

  /**
   * Supplier findMany
   */
  export type SupplierFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    /**
     * Filter, which Suppliers to fetch.
     */
    where?: SupplierWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Suppliers to fetch.
     */
    orderBy?: SupplierOrderByWithRelationInput | SupplierOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Suppliers.
     */
    cursor?: SupplierWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Suppliers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Suppliers.
     */
    skip?: number
    distinct?: SupplierScalarFieldEnum | SupplierScalarFieldEnum[]
  }

  /**
   * Supplier create
   */
  export type SupplierCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    /**
     * The data needed to create a Supplier.
     */
    data: XOR<SupplierCreateInput, SupplierUncheckedCreateInput>
  }

  /**
   * Supplier createMany
   */
  export type SupplierCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Suppliers.
     */
    data: SupplierCreateManyInput | SupplierCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Supplier update
   */
  export type SupplierUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    /**
     * The data needed to update a Supplier.
     */
    data: XOR<SupplierUpdateInput, SupplierUncheckedUpdateInput>
    /**
     * Choose, which Supplier to update.
     */
    where: SupplierWhereUniqueInput
  }

  /**
   * Supplier updateMany
   */
  export type SupplierUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Suppliers.
     */
    data: XOR<SupplierUpdateManyMutationInput, SupplierUncheckedUpdateManyInput>
    /**
     * Filter which Suppliers to update
     */
    where?: SupplierWhereInput
    /**
     * Limit how many Suppliers to update.
     */
    limit?: number
  }

  /**
   * Supplier upsert
   */
  export type SupplierUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    /**
     * The filter to search for the Supplier to update in case it exists.
     */
    where: SupplierWhereUniqueInput
    /**
     * In case the Supplier found by the `where` argument doesn't exist, create a new Supplier with this data.
     */
    create: XOR<SupplierCreateInput, SupplierUncheckedCreateInput>
    /**
     * In case the Supplier was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SupplierUpdateInput, SupplierUncheckedUpdateInput>
  }

  /**
   * Supplier delete
   */
  export type SupplierDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
    /**
     * Filter which Supplier to delete.
     */
    where: SupplierWhereUniqueInput
  }

  /**
   * Supplier deleteMany
   */
  export type SupplierDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Suppliers to delete
     */
    where?: SupplierWhereInput
    /**
     * Limit how many Suppliers to delete.
     */
    limit?: number
  }

  /**
   * Supplier.batches
   */
  export type Supplier$batchesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    where?: BatchWhereInput
    orderBy?: BatchOrderByWithRelationInput | BatchOrderByWithRelationInput[]
    cursor?: BatchWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BatchScalarFieldEnum | BatchScalarFieldEnum[]
  }

  /**
   * Supplier without action
   */
  export type SupplierDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Supplier
     */
    select?: SupplierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Supplier
     */
    omit?: SupplierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplierInclude<ExtArgs> | null
  }


  /**
   * Model Product
   */

  export type AggregateProduct = {
    _count: ProductCountAggregateOutputType | null
    _avg: ProductAvgAggregateOutputType | null
    _sum: ProductSumAggregateOutputType | null
    _min: ProductMinAggregateOutputType | null
    _max: ProductMaxAggregateOutputType | null
  }

  export type ProductAvgAggregateOutputType = {
    Product_ID: number | null
  }

  export type ProductSumAggregateOutputType = {
    Product_ID: number | null
  }

  export type ProductMinAggregateOutputType = {
    Product_ID: number | null
    Species: string | null
    Category: string | null
    Description: string | null
  }

  export type ProductMaxAggregateOutputType = {
    Product_ID: number | null
    Species: string | null
    Category: string | null
    Description: string | null
  }

  export type ProductCountAggregateOutputType = {
    Product_ID: number
    Species: number
    Category: number
    Description: number
    _all: number
  }


  export type ProductAvgAggregateInputType = {
    Product_ID?: true
  }

  export type ProductSumAggregateInputType = {
    Product_ID?: true
  }

  export type ProductMinAggregateInputType = {
    Product_ID?: true
    Species?: true
    Category?: true
    Description?: true
  }

  export type ProductMaxAggregateInputType = {
    Product_ID?: true
    Species?: true
    Category?: true
    Description?: true
  }

  export type ProductCountAggregateInputType = {
    Product_ID?: true
    Species?: true
    Category?: true
    Description?: true
    _all?: true
  }

  export type ProductAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Product to aggregate.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Products
    **/
    _count?: true | ProductCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProductAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProductSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductMaxAggregateInputType
  }

  export type GetProductAggregateType<T extends ProductAggregateArgs> = {
        [P in keyof T & keyof AggregateProduct]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProduct[P]>
      : GetScalarType<T[P], AggregateProduct[P]>
  }




  export type ProductGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductWhereInput
    orderBy?: ProductOrderByWithAggregationInput | ProductOrderByWithAggregationInput[]
    by: ProductScalarFieldEnum[] | ProductScalarFieldEnum
    having?: ProductScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductCountAggregateInputType | true
    _avg?: ProductAvgAggregateInputType
    _sum?: ProductSumAggregateInputType
    _min?: ProductMinAggregateInputType
    _max?: ProductMaxAggregateInputType
  }

  export type ProductGroupByOutputType = {
    Product_ID: number
    Species: string
    Category: string | null
    Description: string | null
    _count: ProductCountAggregateOutputType | null
    _avg: ProductAvgAggregateOutputType | null
    _sum: ProductSumAggregateOutputType | null
    _min: ProductMinAggregateOutputType | null
    _max: ProductMaxAggregateOutputType | null
  }

  type GetProductGroupByPayload<T extends ProductGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductGroupByOutputType[P]>
            : GetScalarType<T[P], ProductGroupByOutputType[P]>
        }
      >
    >


  export type ProductSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    Product_ID?: boolean
    Species?: boolean
    Category?: boolean
    Description?: boolean
    batches?: boolean | Product$batchesArgs<ExtArgs>
    order_items?: boolean | Product$order_itemsArgs<ExtArgs>
    _count?: boolean | ProductCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["product"]>



  export type ProductSelectScalar = {
    Product_ID?: boolean
    Species?: boolean
    Category?: boolean
    Description?: boolean
  }

  export type ProductOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"Product_ID" | "Species" | "Category" | "Description", ExtArgs["result"]["product"]>
  export type ProductInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    batches?: boolean | Product$batchesArgs<ExtArgs>
    order_items?: boolean | Product$order_itemsArgs<ExtArgs>
    _count?: boolean | ProductCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $ProductPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Product"
    objects: {
      batches: Prisma.$BatchPayload<ExtArgs>[]
      order_items: Prisma.$Order_ItemPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      Product_ID: number
      Species: string
      Category: string | null
      Description: string | null
    }, ExtArgs["result"]["product"]>
    composites: {}
  }

  type ProductGetPayload<S extends boolean | null | undefined | ProductDefaultArgs> = $Result.GetResult<Prisma.$ProductPayload, S>

  type ProductCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProductFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProductCountAggregateInputType | true
    }

  export interface ProductDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Product'], meta: { name: 'Product' } }
    /**
     * Find zero or one Product that matches the filter.
     * @param {ProductFindUniqueArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductFindUniqueArgs>(args: SelectSubset<T, ProductFindUniqueArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Product that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProductFindUniqueOrThrowArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Product that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindFirstArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductFindFirstArgs>(args?: SelectSubset<T, ProductFindFirstArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Product that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindFirstOrThrowArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Products that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Products
     * const products = await prisma.product.findMany()
     * 
     * // Get first 10 Products
     * const products = await prisma.product.findMany({ take: 10 })
     * 
     * // Only select the `Product_ID`
     * const productWithProduct_IDOnly = await prisma.product.findMany({ select: { Product_ID: true } })
     * 
     */
    findMany<T extends ProductFindManyArgs>(args?: SelectSubset<T, ProductFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Product.
     * @param {ProductCreateArgs} args - Arguments to create a Product.
     * @example
     * // Create one Product
     * const Product = await prisma.product.create({
     *   data: {
     *     // ... data to create a Product
     *   }
     * })
     * 
     */
    create<T extends ProductCreateArgs>(args: SelectSubset<T, ProductCreateArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Products.
     * @param {ProductCreateManyArgs} args - Arguments to create many Products.
     * @example
     * // Create many Products
     * const product = await prisma.product.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductCreateManyArgs>(args?: SelectSubset<T, ProductCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Product.
     * @param {ProductDeleteArgs} args - Arguments to delete one Product.
     * @example
     * // Delete one Product
     * const Product = await prisma.product.delete({
     *   where: {
     *     // ... filter to delete one Product
     *   }
     * })
     * 
     */
    delete<T extends ProductDeleteArgs>(args: SelectSubset<T, ProductDeleteArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Product.
     * @param {ProductUpdateArgs} args - Arguments to update one Product.
     * @example
     * // Update one Product
     * const product = await prisma.product.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductUpdateArgs>(args: SelectSubset<T, ProductUpdateArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Products.
     * @param {ProductDeleteManyArgs} args - Arguments to filter Products to delete.
     * @example
     * // Delete a few Products
     * const { count } = await prisma.product.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductDeleteManyArgs>(args?: SelectSubset<T, ProductDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Products.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Products
     * const product = await prisma.product.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductUpdateManyArgs>(args: SelectSubset<T, ProductUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Product.
     * @param {ProductUpsertArgs} args - Arguments to update or create a Product.
     * @example
     * // Update or create a Product
     * const product = await prisma.product.upsert({
     *   create: {
     *     // ... data to create a Product
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Product we want to update
     *   }
     * })
     */
    upsert<T extends ProductUpsertArgs>(args: SelectSubset<T, ProductUpsertArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Products.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductCountArgs} args - Arguments to filter Products to count.
     * @example
     * // Count the number of Products
     * const count = await prisma.product.count({
     *   where: {
     *     // ... the filter for the Products we want to count
     *   }
     * })
    **/
    count<T extends ProductCountArgs>(
      args?: Subset<T, ProductCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Product.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProductAggregateArgs>(args: Subset<T, ProductAggregateArgs>): Prisma.PrismaPromise<GetProductAggregateType<T>>

    /**
     * Group by Product.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProductGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductGroupByArgs['orderBy'] }
        : { orderBy?: ProductGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProductGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Product model
   */
  readonly fields: ProductFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Product.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    batches<T extends Product$batchesArgs<ExtArgs> = {}>(args?: Subset<T, Product$batchesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    order_items<T extends Product$order_itemsArgs<ExtArgs> = {}>(args?: Subset<T, Product$order_itemsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Order_ItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Product model
   */
  interface ProductFieldRefs {
    readonly Product_ID: FieldRef<"Product", 'Int'>
    readonly Species: FieldRef<"Product", 'String'>
    readonly Category: FieldRef<"Product", 'String'>
    readonly Description: FieldRef<"Product", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Product findUnique
   */
  export type ProductFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product findUniqueOrThrow
   */
  export type ProductFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product findFirst
   */
  export type ProductFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product findFirstOrThrow
   */
  export type ProductFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product findMany
   */
  export type ProductFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Products to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product create
   */
  export type ProductCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The data needed to create a Product.
     */
    data: XOR<ProductCreateInput, ProductUncheckedCreateInput>
  }

  /**
   * Product createMany
   */
  export type ProductCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Products.
     */
    data: ProductCreateManyInput | ProductCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Product update
   */
  export type ProductUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The data needed to update a Product.
     */
    data: XOR<ProductUpdateInput, ProductUncheckedUpdateInput>
    /**
     * Choose, which Product to update.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product updateMany
   */
  export type ProductUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Products.
     */
    data: XOR<ProductUpdateManyMutationInput, ProductUncheckedUpdateManyInput>
    /**
     * Filter which Products to update
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to update.
     */
    limit?: number
  }

  /**
   * Product upsert
   */
  export type ProductUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The filter to search for the Product to update in case it exists.
     */
    where: ProductWhereUniqueInput
    /**
     * In case the Product found by the `where` argument doesn't exist, create a new Product with this data.
     */
    create: XOR<ProductCreateInput, ProductUncheckedCreateInput>
    /**
     * In case the Product was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductUpdateInput, ProductUncheckedUpdateInput>
  }

  /**
   * Product delete
   */
  export type ProductDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter which Product to delete.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product deleteMany
   */
  export type ProductDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Products to delete
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to delete.
     */
    limit?: number
  }

  /**
   * Product.batches
   */
  export type Product$batchesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    where?: BatchWhereInput
    orderBy?: BatchOrderByWithRelationInput | BatchOrderByWithRelationInput[]
    cursor?: BatchWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BatchScalarFieldEnum | BatchScalarFieldEnum[]
  }

  /**
   * Product.order_items
   */
  export type Product$order_itemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order_Item
     */
    select?: Order_ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order_Item
     */
    omit?: Order_ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Order_ItemInclude<ExtArgs> | null
    where?: Order_ItemWhereInput
    orderBy?: Order_ItemOrderByWithRelationInput | Order_ItemOrderByWithRelationInput[]
    cursor?: Order_ItemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Order_ItemScalarFieldEnum | Order_ItemScalarFieldEnum[]
  }

  /**
   * Product without action
   */
  export type ProductDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
  }


  /**
   * Model Batch
   */

  export type AggregateBatch = {
    _count: BatchCountAggregateOutputType | null
    _avg: BatchAvgAggregateOutputType | null
    _sum: BatchSumAggregateOutputType | null
    _min: BatchMinAggregateOutputType | null
    _max: BatchMaxAggregateOutputType | null
  }

  export type BatchAvgAggregateOutputType = {
    Batch_ID: number | null
    Supplier_ID: number | null
    Product_ID: number | null
    Weight: Decimal | null
  }

  export type BatchSumAggregateOutputType = {
    Batch_ID: number | null
    Supplier_ID: number | null
    Product_ID: number | null
    Weight: Decimal | null
  }

  export type BatchMinAggregateOutputType = {
    Batch_ID: number | null
    Supplier_ID: number | null
    Product_ID: number | null
    Date_Received: Date | null
    Weight: Decimal | null
    Status: string | null
  }

  export type BatchMaxAggregateOutputType = {
    Batch_ID: number | null
    Supplier_ID: number | null
    Product_ID: number | null
    Date_Received: Date | null
    Weight: Decimal | null
    Status: string | null
  }

  export type BatchCountAggregateOutputType = {
    Batch_ID: number
    Supplier_ID: number
    Product_ID: number
    Date_Received: number
    Weight: number
    Status: number
    _all: number
  }


  export type BatchAvgAggregateInputType = {
    Batch_ID?: true
    Supplier_ID?: true
    Product_ID?: true
    Weight?: true
  }

  export type BatchSumAggregateInputType = {
    Batch_ID?: true
    Supplier_ID?: true
    Product_ID?: true
    Weight?: true
  }

  export type BatchMinAggregateInputType = {
    Batch_ID?: true
    Supplier_ID?: true
    Product_ID?: true
    Date_Received?: true
    Weight?: true
    Status?: true
  }

  export type BatchMaxAggregateInputType = {
    Batch_ID?: true
    Supplier_ID?: true
    Product_ID?: true
    Date_Received?: true
    Weight?: true
    Status?: true
  }

  export type BatchCountAggregateInputType = {
    Batch_ID?: true
    Supplier_ID?: true
    Product_ID?: true
    Date_Received?: true
    Weight?: true
    Status?: true
    _all?: true
  }

  export type BatchAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Batch to aggregate.
     */
    where?: BatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Batches to fetch.
     */
    orderBy?: BatchOrderByWithRelationInput | BatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Batches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Batches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Batches
    **/
    _count?: true | BatchCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BatchAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BatchSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BatchMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BatchMaxAggregateInputType
  }

  export type GetBatchAggregateType<T extends BatchAggregateArgs> = {
        [P in keyof T & keyof AggregateBatch]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBatch[P]>
      : GetScalarType<T[P], AggregateBatch[P]>
  }




  export type BatchGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BatchWhereInput
    orderBy?: BatchOrderByWithAggregationInput | BatchOrderByWithAggregationInput[]
    by: BatchScalarFieldEnum[] | BatchScalarFieldEnum
    having?: BatchScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BatchCountAggregateInputType | true
    _avg?: BatchAvgAggregateInputType
    _sum?: BatchSumAggregateInputType
    _min?: BatchMinAggregateInputType
    _max?: BatchMaxAggregateInputType
  }

  export type BatchGroupByOutputType = {
    Batch_ID: number
    Supplier_ID: number
    Product_ID: number
    Date_Received: Date
    Weight: Decimal
    Status: string
    _count: BatchCountAggregateOutputType | null
    _avg: BatchAvgAggregateOutputType | null
    _sum: BatchSumAggregateOutputType | null
    _min: BatchMinAggregateOutputType | null
    _max: BatchMaxAggregateOutputType | null
  }

  type GetBatchGroupByPayload<T extends BatchGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BatchGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BatchGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BatchGroupByOutputType[P]>
            : GetScalarType<T[P], BatchGroupByOutputType[P]>
        }
      >
    >


  export type BatchSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    Batch_ID?: boolean
    Supplier_ID?: boolean
    Product_ID?: boolean
    Date_Received?: boolean
    Weight?: boolean
    Status?: boolean
    supplier?: boolean | SupplierDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
    qc_inspections?: boolean | Batch$qc_inspectionsArgs<ExtArgs>
    inventory?: boolean | Batch$inventoryArgs<ExtArgs>
    _count?: boolean | BatchCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["batch"]>



  export type BatchSelectScalar = {
    Batch_ID?: boolean
    Supplier_ID?: boolean
    Product_ID?: boolean
    Date_Received?: boolean
    Weight?: boolean
    Status?: boolean
  }

  export type BatchOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"Batch_ID" | "Supplier_ID" | "Product_ID" | "Date_Received" | "Weight" | "Status", ExtArgs["result"]["batch"]>
  export type BatchInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    supplier?: boolean | SupplierDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
    qc_inspections?: boolean | Batch$qc_inspectionsArgs<ExtArgs>
    inventory?: boolean | Batch$inventoryArgs<ExtArgs>
    _count?: boolean | BatchCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $BatchPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Batch"
    objects: {
      supplier: Prisma.$SupplierPayload<ExtArgs>
      product: Prisma.$ProductPayload<ExtArgs>
      qc_inspections: Prisma.$QC_InspectionPayload<ExtArgs>[]
      inventory: Prisma.$InventoryPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      Batch_ID: number
      Supplier_ID: number
      Product_ID: number
      Date_Received: Date
      Weight: Prisma.Decimal
      Status: string
    }, ExtArgs["result"]["batch"]>
    composites: {}
  }

  type BatchGetPayload<S extends boolean | null | undefined | BatchDefaultArgs> = $Result.GetResult<Prisma.$BatchPayload, S>

  type BatchCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BatchFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BatchCountAggregateInputType | true
    }

  export interface BatchDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Batch'], meta: { name: 'Batch' } }
    /**
     * Find zero or one Batch that matches the filter.
     * @param {BatchFindUniqueArgs} args - Arguments to find a Batch
     * @example
     * // Get one Batch
     * const batch = await prisma.batch.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BatchFindUniqueArgs>(args: SelectSubset<T, BatchFindUniqueArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Batch that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BatchFindUniqueOrThrowArgs} args - Arguments to find a Batch
     * @example
     * // Get one Batch
     * const batch = await prisma.batch.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BatchFindUniqueOrThrowArgs>(args: SelectSubset<T, BatchFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Batch that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatchFindFirstArgs} args - Arguments to find a Batch
     * @example
     * // Get one Batch
     * const batch = await prisma.batch.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BatchFindFirstArgs>(args?: SelectSubset<T, BatchFindFirstArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Batch that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatchFindFirstOrThrowArgs} args - Arguments to find a Batch
     * @example
     * // Get one Batch
     * const batch = await prisma.batch.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BatchFindFirstOrThrowArgs>(args?: SelectSubset<T, BatchFindFirstOrThrowArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Batches that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatchFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Batches
     * const batches = await prisma.batch.findMany()
     * 
     * // Get first 10 Batches
     * const batches = await prisma.batch.findMany({ take: 10 })
     * 
     * // Only select the `Batch_ID`
     * const batchWithBatch_IDOnly = await prisma.batch.findMany({ select: { Batch_ID: true } })
     * 
     */
    findMany<T extends BatchFindManyArgs>(args?: SelectSubset<T, BatchFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Batch.
     * @param {BatchCreateArgs} args - Arguments to create a Batch.
     * @example
     * // Create one Batch
     * const Batch = await prisma.batch.create({
     *   data: {
     *     // ... data to create a Batch
     *   }
     * })
     * 
     */
    create<T extends BatchCreateArgs>(args: SelectSubset<T, BatchCreateArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Batches.
     * @param {BatchCreateManyArgs} args - Arguments to create many Batches.
     * @example
     * // Create many Batches
     * const batch = await prisma.batch.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BatchCreateManyArgs>(args?: SelectSubset<T, BatchCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Batch.
     * @param {BatchDeleteArgs} args - Arguments to delete one Batch.
     * @example
     * // Delete one Batch
     * const Batch = await prisma.batch.delete({
     *   where: {
     *     // ... filter to delete one Batch
     *   }
     * })
     * 
     */
    delete<T extends BatchDeleteArgs>(args: SelectSubset<T, BatchDeleteArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Batch.
     * @param {BatchUpdateArgs} args - Arguments to update one Batch.
     * @example
     * // Update one Batch
     * const batch = await prisma.batch.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BatchUpdateArgs>(args: SelectSubset<T, BatchUpdateArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Batches.
     * @param {BatchDeleteManyArgs} args - Arguments to filter Batches to delete.
     * @example
     * // Delete a few Batches
     * const { count } = await prisma.batch.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BatchDeleteManyArgs>(args?: SelectSubset<T, BatchDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Batches.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatchUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Batches
     * const batch = await prisma.batch.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BatchUpdateManyArgs>(args: SelectSubset<T, BatchUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Batch.
     * @param {BatchUpsertArgs} args - Arguments to update or create a Batch.
     * @example
     * // Update or create a Batch
     * const batch = await prisma.batch.upsert({
     *   create: {
     *     // ... data to create a Batch
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Batch we want to update
     *   }
     * })
     */
    upsert<T extends BatchUpsertArgs>(args: SelectSubset<T, BatchUpsertArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Batches.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatchCountArgs} args - Arguments to filter Batches to count.
     * @example
     * // Count the number of Batches
     * const count = await prisma.batch.count({
     *   where: {
     *     // ... the filter for the Batches we want to count
     *   }
     * })
    **/
    count<T extends BatchCountArgs>(
      args?: Subset<T, BatchCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BatchCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Batch.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatchAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BatchAggregateArgs>(args: Subset<T, BatchAggregateArgs>): Prisma.PrismaPromise<GetBatchAggregateType<T>>

    /**
     * Group by Batch.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatchGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BatchGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BatchGroupByArgs['orderBy'] }
        : { orderBy?: BatchGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BatchGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBatchGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Batch model
   */
  readonly fields: BatchFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Batch.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BatchClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    supplier<T extends SupplierDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SupplierDefaultArgs<ExtArgs>>): Prisma__SupplierClient<$Result.GetResult<Prisma.$SupplierPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    qc_inspections<T extends Batch$qc_inspectionsArgs<ExtArgs> = {}>(args?: Subset<T, Batch$qc_inspectionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$QC_InspectionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    inventory<T extends Batch$inventoryArgs<ExtArgs> = {}>(args?: Subset<T, Batch$inventoryArgs<ExtArgs>>): Prisma__InventoryClient<$Result.GetResult<Prisma.$InventoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Batch model
   */
  interface BatchFieldRefs {
    readonly Batch_ID: FieldRef<"Batch", 'Int'>
    readonly Supplier_ID: FieldRef<"Batch", 'Int'>
    readonly Product_ID: FieldRef<"Batch", 'Int'>
    readonly Date_Received: FieldRef<"Batch", 'DateTime'>
    readonly Weight: FieldRef<"Batch", 'Decimal'>
    readonly Status: FieldRef<"Batch", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Batch findUnique
   */
  export type BatchFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * Filter, which Batch to fetch.
     */
    where: BatchWhereUniqueInput
  }

  /**
   * Batch findUniqueOrThrow
   */
  export type BatchFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * Filter, which Batch to fetch.
     */
    where: BatchWhereUniqueInput
  }

  /**
   * Batch findFirst
   */
  export type BatchFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * Filter, which Batch to fetch.
     */
    where?: BatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Batches to fetch.
     */
    orderBy?: BatchOrderByWithRelationInput | BatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Batches.
     */
    cursor?: BatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Batches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Batches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Batches.
     */
    distinct?: BatchScalarFieldEnum | BatchScalarFieldEnum[]
  }

  /**
   * Batch findFirstOrThrow
   */
  export type BatchFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * Filter, which Batch to fetch.
     */
    where?: BatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Batches to fetch.
     */
    orderBy?: BatchOrderByWithRelationInput | BatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Batches.
     */
    cursor?: BatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Batches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Batches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Batches.
     */
    distinct?: BatchScalarFieldEnum | BatchScalarFieldEnum[]
  }

  /**
   * Batch findMany
   */
  export type BatchFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * Filter, which Batches to fetch.
     */
    where?: BatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Batches to fetch.
     */
    orderBy?: BatchOrderByWithRelationInput | BatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Batches.
     */
    cursor?: BatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Batches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Batches.
     */
    skip?: number
    distinct?: BatchScalarFieldEnum | BatchScalarFieldEnum[]
  }

  /**
   * Batch create
   */
  export type BatchCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * The data needed to create a Batch.
     */
    data: XOR<BatchCreateInput, BatchUncheckedCreateInput>
  }

  /**
   * Batch createMany
   */
  export type BatchCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Batches.
     */
    data: BatchCreateManyInput | BatchCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Batch update
   */
  export type BatchUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * The data needed to update a Batch.
     */
    data: XOR<BatchUpdateInput, BatchUncheckedUpdateInput>
    /**
     * Choose, which Batch to update.
     */
    where: BatchWhereUniqueInput
  }

  /**
   * Batch updateMany
   */
  export type BatchUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Batches.
     */
    data: XOR<BatchUpdateManyMutationInput, BatchUncheckedUpdateManyInput>
    /**
     * Filter which Batches to update
     */
    where?: BatchWhereInput
    /**
     * Limit how many Batches to update.
     */
    limit?: number
  }

  /**
   * Batch upsert
   */
  export type BatchUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * The filter to search for the Batch to update in case it exists.
     */
    where: BatchWhereUniqueInput
    /**
     * In case the Batch found by the `where` argument doesn't exist, create a new Batch with this data.
     */
    create: XOR<BatchCreateInput, BatchUncheckedCreateInput>
    /**
     * In case the Batch was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BatchUpdateInput, BatchUncheckedUpdateInput>
  }

  /**
   * Batch delete
   */
  export type BatchDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * Filter which Batch to delete.
     */
    where: BatchWhereUniqueInput
  }

  /**
   * Batch deleteMany
   */
  export type BatchDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Batches to delete
     */
    where?: BatchWhereInput
    /**
     * Limit how many Batches to delete.
     */
    limit?: number
  }

  /**
   * Batch.qc_inspections
   */
  export type Batch$qc_inspectionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QC_Inspection
     */
    select?: QC_InspectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QC_Inspection
     */
    omit?: QC_InspectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QC_InspectionInclude<ExtArgs> | null
    where?: QC_InspectionWhereInput
    orderBy?: QC_InspectionOrderByWithRelationInput | QC_InspectionOrderByWithRelationInput[]
    cursor?: QC_InspectionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: QC_InspectionScalarFieldEnum | QC_InspectionScalarFieldEnum[]
  }

  /**
   * Batch.inventory
   */
  export type Batch$inventoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inventory
     */
    select?: InventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inventory
     */
    omit?: InventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryInclude<ExtArgs> | null
    where?: InventoryWhereInput
  }

  /**
   * Batch without action
   */
  export type BatchDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
  }


  /**
   * Model QC_Inspection
   */

  export type AggregateQC_Inspection = {
    _count: QC_InspectionCountAggregateOutputType | null
    _avg: QC_InspectionAvgAggregateOutputType | null
    _sum: QC_InspectionSumAggregateOutputType | null
    _min: QC_InspectionMinAggregateOutputType | null
    _max: QC_InspectionMaxAggregateOutputType | null
  }

  export type QC_InspectionAvgAggregateOutputType = {
    QC_ID: number | null
    Batch_ID: number | null
    Inspector_ID: number | null
    Moisture: Decimal | null
    Temperature: Decimal | null
  }

  export type QC_InspectionSumAggregateOutputType = {
    QC_ID: number | null
    Batch_ID: number | null
    Inspector_ID: number | null
    Moisture: Decimal | null
    Temperature: Decimal | null
  }

  export type QC_InspectionMinAggregateOutputType = {
    QC_ID: number | null
    Batch_ID: number | null
    Inspector_ID: number | null
    Moisture: Decimal | null
    Temperature: Decimal | null
    Grade: string | null
    Result: string | null
    Inspection_Date: Date | null
  }

  export type QC_InspectionMaxAggregateOutputType = {
    QC_ID: number | null
    Batch_ID: number | null
    Inspector_ID: number | null
    Moisture: Decimal | null
    Temperature: Decimal | null
    Grade: string | null
    Result: string | null
    Inspection_Date: Date | null
  }

  export type QC_InspectionCountAggregateOutputType = {
    QC_ID: number
    Batch_ID: number
    Inspector_ID: number
    Moisture: number
    Temperature: number
    Grade: number
    Result: number
    Inspection_Date: number
    _all: number
  }


  export type QC_InspectionAvgAggregateInputType = {
    QC_ID?: true
    Batch_ID?: true
    Inspector_ID?: true
    Moisture?: true
    Temperature?: true
  }

  export type QC_InspectionSumAggregateInputType = {
    QC_ID?: true
    Batch_ID?: true
    Inspector_ID?: true
    Moisture?: true
    Temperature?: true
  }

  export type QC_InspectionMinAggregateInputType = {
    QC_ID?: true
    Batch_ID?: true
    Inspector_ID?: true
    Moisture?: true
    Temperature?: true
    Grade?: true
    Result?: true
    Inspection_Date?: true
  }

  export type QC_InspectionMaxAggregateInputType = {
    QC_ID?: true
    Batch_ID?: true
    Inspector_ID?: true
    Moisture?: true
    Temperature?: true
    Grade?: true
    Result?: true
    Inspection_Date?: true
  }

  export type QC_InspectionCountAggregateInputType = {
    QC_ID?: true
    Batch_ID?: true
    Inspector_ID?: true
    Moisture?: true
    Temperature?: true
    Grade?: true
    Result?: true
    Inspection_Date?: true
    _all?: true
  }

  export type QC_InspectionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which QC_Inspection to aggregate.
     */
    where?: QC_InspectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of QC_Inspections to fetch.
     */
    orderBy?: QC_InspectionOrderByWithRelationInput | QC_InspectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: QC_InspectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` QC_Inspections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` QC_Inspections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned QC_Inspections
    **/
    _count?: true | QC_InspectionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: QC_InspectionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: QC_InspectionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: QC_InspectionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: QC_InspectionMaxAggregateInputType
  }

  export type GetQC_InspectionAggregateType<T extends QC_InspectionAggregateArgs> = {
        [P in keyof T & keyof AggregateQC_Inspection]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateQC_Inspection[P]>
      : GetScalarType<T[P], AggregateQC_Inspection[P]>
  }




  export type QC_InspectionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: QC_InspectionWhereInput
    orderBy?: QC_InspectionOrderByWithAggregationInput | QC_InspectionOrderByWithAggregationInput[]
    by: QC_InspectionScalarFieldEnum[] | QC_InspectionScalarFieldEnum
    having?: QC_InspectionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: QC_InspectionCountAggregateInputType | true
    _avg?: QC_InspectionAvgAggregateInputType
    _sum?: QC_InspectionSumAggregateInputType
    _min?: QC_InspectionMinAggregateInputType
    _max?: QC_InspectionMaxAggregateInputType
  }

  export type QC_InspectionGroupByOutputType = {
    QC_ID: number
    Batch_ID: number
    Inspector_ID: number
    Moisture: Decimal | null
    Temperature: Decimal | null
    Grade: string | null
    Result: string
    Inspection_Date: Date
    _count: QC_InspectionCountAggregateOutputType | null
    _avg: QC_InspectionAvgAggregateOutputType | null
    _sum: QC_InspectionSumAggregateOutputType | null
    _min: QC_InspectionMinAggregateOutputType | null
    _max: QC_InspectionMaxAggregateOutputType | null
  }

  type GetQC_InspectionGroupByPayload<T extends QC_InspectionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<QC_InspectionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof QC_InspectionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], QC_InspectionGroupByOutputType[P]>
            : GetScalarType<T[P], QC_InspectionGroupByOutputType[P]>
        }
      >
    >


  export type QC_InspectionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    QC_ID?: boolean
    Batch_ID?: boolean
    Inspector_ID?: boolean
    Moisture?: boolean
    Temperature?: boolean
    Grade?: boolean
    Result?: boolean
    Inspection_Date?: boolean
    batch?: boolean | BatchDefaultArgs<ExtArgs>
    inspector?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["qC_Inspection"]>



  export type QC_InspectionSelectScalar = {
    QC_ID?: boolean
    Batch_ID?: boolean
    Inspector_ID?: boolean
    Moisture?: boolean
    Temperature?: boolean
    Grade?: boolean
    Result?: boolean
    Inspection_Date?: boolean
  }

  export type QC_InspectionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"QC_ID" | "Batch_ID" | "Inspector_ID" | "Moisture" | "Temperature" | "Grade" | "Result" | "Inspection_Date", ExtArgs["result"]["qC_Inspection"]>
  export type QC_InspectionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    batch?: boolean | BatchDefaultArgs<ExtArgs>
    inspector?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $QC_InspectionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "QC_Inspection"
    objects: {
      batch: Prisma.$BatchPayload<ExtArgs>
      inspector: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      QC_ID: number
      Batch_ID: number
      Inspector_ID: number
      Moisture: Prisma.Decimal | null
      Temperature: Prisma.Decimal | null
      Grade: string | null
      Result: string
      Inspection_Date: Date
    }, ExtArgs["result"]["qC_Inspection"]>
    composites: {}
  }

  type QC_InspectionGetPayload<S extends boolean | null | undefined | QC_InspectionDefaultArgs> = $Result.GetResult<Prisma.$QC_InspectionPayload, S>

  type QC_InspectionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<QC_InspectionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: QC_InspectionCountAggregateInputType | true
    }

  export interface QC_InspectionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['QC_Inspection'], meta: { name: 'QC_Inspection' } }
    /**
     * Find zero or one QC_Inspection that matches the filter.
     * @param {QC_InspectionFindUniqueArgs} args - Arguments to find a QC_Inspection
     * @example
     * // Get one QC_Inspection
     * const qC_Inspection = await prisma.qC_Inspection.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends QC_InspectionFindUniqueArgs>(args: SelectSubset<T, QC_InspectionFindUniqueArgs<ExtArgs>>): Prisma__QC_InspectionClient<$Result.GetResult<Prisma.$QC_InspectionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one QC_Inspection that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {QC_InspectionFindUniqueOrThrowArgs} args - Arguments to find a QC_Inspection
     * @example
     * // Get one QC_Inspection
     * const qC_Inspection = await prisma.qC_Inspection.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends QC_InspectionFindUniqueOrThrowArgs>(args: SelectSubset<T, QC_InspectionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__QC_InspectionClient<$Result.GetResult<Prisma.$QC_InspectionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first QC_Inspection that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QC_InspectionFindFirstArgs} args - Arguments to find a QC_Inspection
     * @example
     * // Get one QC_Inspection
     * const qC_Inspection = await prisma.qC_Inspection.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends QC_InspectionFindFirstArgs>(args?: SelectSubset<T, QC_InspectionFindFirstArgs<ExtArgs>>): Prisma__QC_InspectionClient<$Result.GetResult<Prisma.$QC_InspectionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first QC_Inspection that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QC_InspectionFindFirstOrThrowArgs} args - Arguments to find a QC_Inspection
     * @example
     * // Get one QC_Inspection
     * const qC_Inspection = await prisma.qC_Inspection.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends QC_InspectionFindFirstOrThrowArgs>(args?: SelectSubset<T, QC_InspectionFindFirstOrThrowArgs<ExtArgs>>): Prisma__QC_InspectionClient<$Result.GetResult<Prisma.$QC_InspectionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more QC_Inspections that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QC_InspectionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all QC_Inspections
     * const qC_Inspections = await prisma.qC_Inspection.findMany()
     * 
     * // Get first 10 QC_Inspections
     * const qC_Inspections = await prisma.qC_Inspection.findMany({ take: 10 })
     * 
     * // Only select the `QC_ID`
     * const qC_InspectionWithQC_IDOnly = await prisma.qC_Inspection.findMany({ select: { QC_ID: true } })
     * 
     */
    findMany<T extends QC_InspectionFindManyArgs>(args?: SelectSubset<T, QC_InspectionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$QC_InspectionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a QC_Inspection.
     * @param {QC_InspectionCreateArgs} args - Arguments to create a QC_Inspection.
     * @example
     * // Create one QC_Inspection
     * const QC_Inspection = await prisma.qC_Inspection.create({
     *   data: {
     *     // ... data to create a QC_Inspection
     *   }
     * })
     * 
     */
    create<T extends QC_InspectionCreateArgs>(args: SelectSubset<T, QC_InspectionCreateArgs<ExtArgs>>): Prisma__QC_InspectionClient<$Result.GetResult<Prisma.$QC_InspectionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many QC_Inspections.
     * @param {QC_InspectionCreateManyArgs} args - Arguments to create many QC_Inspections.
     * @example
     * // Create many QC_Inspections
     * const qC_Inspection = await prisma.qC_Inspection.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends QC_InspectionCreateManyArgs>(args?: SelectSubset<T, QC_InspectionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a QC_Inspection.
     * @param {QC_InspectionDeleteArgs} args - Arguments to delete one QC_Inspection.
     * @example
     * // Delete one QC_Inspection
     * const QC_Inspection = await prisma.qC_Inspection.delete({
     *   where: {
     *     // ... filter to delete one QC_Inspection
     *   }
     * })
     * 
     */
    delete<T extends QC_InspectionDeleteArgs>(args: SelectSubset<T, QC_InspectionDeleteArgs<ExtArgs>>): Prisma__QC_InspectionClient<$Result.GetResult<Prisma.$QC_InspectionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one QC_Inspection.
     * @param {QC_InspectionUpdateArgs} args - Arguments to update one QC_Inspection.
     * @example
     * // Update one QC_Inspection
     * const qC_Inspection = await prisma.qC_Inspection.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends QC_InspectionUpdateArgs>(args: SelectSubset<T, QC_InspectionUpdateArgs<ExtArgs>>): Prisma__QC_InspectionClient<$Result.GetResult<Prisma.$QC_InspectionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more QC_Inspections.
     * @param {QC_InspectionDeleteManyArgs} args - Arguments to filter QC_Inspections to delete.
     * @example
     * // Delete a few QC_Inspections
     * const { count } = await prisma.qC_Inspection.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends QC_InspectionDeleteManyArgs>(args?: SelectSubset<T, QC_InspectionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more QC_Inspections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QC_InspectionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many QC_Inspections
     * const qC_Inspection = await prisma.qC_Inspection.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends QC_InspectionUpdateManyArgs>(args: SelectSubset<T, QC_InspectionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one QC_Inspection.
     * @param {QC_InspectionUpsertArgs} args - Arguments to update or create a QC_Inspection.
     * @example
     * // Update or create a QC_Inspection
     * const qC_Inspection = await prisma.qC_Inspection.upsert({
     *   create: {
     *     // ... data to create a QC_Inspection
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the QC_Inspection we want to update
     *   }
     * })
     */
    upsert<T extends QC_InspectionUpsertArgs>(args: SelectSubset<T, QC_InspectionUpsertArgs<ExtArgs>>): Prisma__QC_InspectionClient<$Result.GetResult<Prisma.$QC_InspectionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of QC_Inspections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QC_InspectionCountArgs} args - Arguments to filter QC_Inspections to count.
     * @example
     * // Count the number of QC_Inspections
     * const count = await prisma.qC_Inspection.count({
     *   where: {
     *     // ... the filter for the QC_Inspections we want to count
     *   }
     * })
    **/
    count<T extends QC_InspectionCountArgs>(
      args?: Subset<T, QC_InspectionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], QC_InspectionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a QC_Inspection.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QC_InspectionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends QC_InspectionAggregateArgs>(args: Subset<T, QC_InspectionAggregateArgs>): Prisma.PrismaPromise<GetQC_InspectionAggregateType<T>>

    /**
     * Group by QC_Inspection.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QC_InspectionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends QC_InspectionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: QC_InspectionGroupByArgs['orderBy'] }
        : { orderBy?: QC_InspectionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, QC_InspectionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetQC_InspectionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the QC_Inspection model
   */
  readonly fields: QC_InspectionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for QC_Inspection.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__QC_InspectionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    batch<T extends BatchDefaultArgs<ExtArgs> = {}>(args?: Subset<T, BatchDefaultArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    inspector<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the QC_Inspection model
   */
  interface QC_InspectionFieldRefs {
    readonly QC_ID: FieldRef<"QC_Inspection", 'Int'>
    readonly Batch_ID: FieldRef<"QC_Inspection", 'Int'>
    readonly Inspector_ID: FieldRef<"QC_Inspection", 'Int'>
    readonly Moisture: FieldRef<"QC_Inspection", 'Decimal'>
    readonly Temperature: FieldRef<"QC_Inspection", 'Decimal'>
    readonly Grade: FieldRef<"QC_Inspection", 'String'>
    readonly Result: FieldRef<"QC_Inspection", 'String'>
    readonly Inspection_Date: FieldRef<"QC_Inspection", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * QC_Inspection findUnique
   */
  export type QC_InspectionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QC_Inspection
     */
    select?: QC_InspectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QC_Inspection
     */
    omit?: QC_InspectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QC_InspectionInclude<ExtArgs> | null
    /**
     * Filter, which QC_Inspection to fetch.
     */
    where: QC_InspectionWhereUniqueInput
  }

  /**
   * QC_Inspection findUniqueOrThrow
   */
  export type QC_InspectionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QC_Inspection
     */
    select?: QC_InspectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QC_Inspection
     */
    omit?: QC_InspectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QC_InspectionInclude<ExtArgs> | null
    /**
     * Filter, which QC_Inspection to fetch.
     */
    where: QC_InspectionWhereUniqueInput
  }

  /**
   * QC_Inspection findFirst
   */
  export type QC_InspectionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QC_Inspection
     */
    select?: QC_InspectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QC_Inspection
     */
    omit?: QC_InspectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QC_InspectionInclude<ExtArgs> | null
    /**
     * Filter, which QC_Inspection to fetch.
     */
    where?: QC_InspectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of QC_Inspections to fetch.
     */
    orderBy?: QC_InspectionOrderByWithRelationInput | QC_InspectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for QC_Inspections.
     */
    cursor?: QC_InspectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` QC_Inspections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` QC_Inspections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of QC_Inspections.
     */
    distinct?: QC_InspectionScalarFieldEnum | QC_InspectionScalarFieldEnum[]
  }

  /**
   * QC_Inspection findFirstOrThrow
   */
  export type QC_InspectionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QC_Inspection
     */
    select?: QC_InspectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QC_Inspection
     */
    omit?: QC_InspectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QC_InspectionInclude<ExtArgs> | null
    /**
     * Filter, which QC_Inspection to fetch.
     */
    where?: QC_InspectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of QC_Inspections to fetch.
     */
    orderBy?: QC_InspectionOrderByWithRelationInput | QC_InspectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for QC_Inspections.
     */
    cursor?: QC_InspectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` QC_Inspections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` QC_Inspections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of QC_Inspections.
     */
    distinct?: QC_InspectionScalarFieldEnum | QC_InspectionScalarFieldEnum[]
  }

  /**
   * QC_Inspection findMany
   */
  export type QC_InspectionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QC_Inspection
     */
    select?: QC_InspectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QC_Inspection
     */
    omit?: QC_InspectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QC_InspectionInclude<ExtArgs> | null
    /**
     * Filter, which QC_Inspections to fetch.
     */
    where?: QC_InspectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of QC_Inspections to fetch.
     */
    orderBy?: QC_InspectionOrderByWithRelationInput | QC_InspectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing QC_Inspections.
     */
    cursor?: QC_InspectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` QC_Inspections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` QC_Inspections.
     */
    skip?: number
    distinct?: QC_InspectionScalarFieldEnum | QC_InspectionScalarFieldEnum[]
  }

  /**
   * QC_Inspection create
   */
  export type QC_InspectionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QC_Inspection
     */
    select?: QC_InspectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QC_Inspection
     */
    omit?: QC_InspectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QC_InspectionInclude<ExtArgs> | null
    /**
     * The data needed to create a QC_Inspection.
     */
    data: XOR<QC_InspectionCreateInput, QC_InspectionUncheckedCreateInput>
  }

  /**
   * QC_Inspection createMany
   */
  export type QC_InspectionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many QC_Inspections.
     */
    data: QC_InspectionCreateManyInput | QC_InspectionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * QC_Inspection update
   */
  export type QC_InspectionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QC_Inspection
     */
    select?: QC_InspectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QC_Inspection
     */
    omit?: QC_InspectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QC_InspectionInclude<ExtArgs> | null
    /**
     * The data needed to update a QC_Inspection.
     */
    data: XOR<QC_InspectionUpdateInput, QC_InspectionUncheckedUpdateInput>
    /**
     * Choose, which QC_Inspection to update.
     */
    where: QC_InspectionWhereUniqueInput
  }

  /**
   * QC_Inspection updateMany
   */
  export type QC_InspectionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update QC_Inspections.
     */
    data: XOR<QC_InspectionUpdateManyMutationInput, QC_InspectionUncheckedUpdateManyInput>
    /**
     * Filter which QC_Inspections to update
     */
    where?: QC_InspectionWhereInput
    /**
     * Limit how many QC_Inspections to update.
     */
    limit?: number
  }

  /**
   * QC_Inspection upsert
   */
  export type QC_InspectionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QC_Inspection
     */
    select?: QC_InspectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QC_Inspection
     */
    omit?: QC_InspectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QC_InspectionInclude<ExtArgs> | null
    /**
     * The filter to search for the QC_Inspection to update in case it exists.
     */
    where: QC_InspectionWhereUniqueInput
    /**
     * In case the QC_Inspection found by the `where` argument doesn't exist, create a new QC_Inspection with this data.
     */
    create: XOR<QC_InspectionCreateInput, QC_InspectionUncheckedCreateInput>
    /**
     * In case the QC_Inspection was found with the provided `where` argument, update it with this data.
     */
    update: XOR<QC_InspectionUpdateInput, QC_InspectionUncheckedUpdateInput>
  }

  /**
   * QC_Inspection delete
   */
  export type QC_InspectionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QC_Inspection
     */
    select?: QC_InspectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QC_Inspection
     */
    omit?: QC_InspectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QC_InspectionInclude<ExtArgs> | null
    /**
     * Filter which QC_Inspection to delete.
     */
    where: QC_InspectionWhereUniqueInput
  }

  /**
   * QC_Inspection deleteMany
   */
  export type QC_InspectionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which QC_Inspections to delete
     */
    where?: QC_InspectionWhereInput
    /**
     * Limit how many QC_Inspections to delete.
     */
    limit?: number
  }

  /**
   * QC_Inspection without action
   */
  export type QC_InspectionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QC_Inspection
     */
    select?: QC_InspectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QC_Inspection
     */
    omit?: QC_InspectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QC_InspectionInclude<ExtArgs> | null
  }


  /**
   * Model Inventory
   */

  export type AggregateInventory = {
    _count: InventoryCountAggregateOutputType | null
    _avg: InventoryAvgAggregateOutputType | null
    _sum: InventorySumAggregateOutputType | null
    _min: InventoryMinAggregateOutputType | null
    _max: InventoryMaxAggregateOutputType | null
  }

  export type InventoryAvgAggregateOutputType = {
    Batch_ID: number | null
    Available_Quantity: Decimal | null
    Location_ID: number | null
  }

  export type InventorySumAggregateOutputType = {
    Batch_ID: number | null
    Available_Quantity: Decimal | null
    Location_ID: number | null
  }

  export type InventoryMinAggregateOutputType = {
    Batch_ID: number | null
    Available_Quantity: Decimal | null
    Location_ID: number | null
  }

  export type InventoryMaxAggregateOutputType = {
    Batch_ID: number | null
    Available_Quantity: Decimal | null
    Location_ID: number | null
  }

  export type InventoryCountAggregateOutputType = {
    Batch_ID: number
    Available_Quantity: number
    Location_ID: number
    _all: number
  }


  export type InventoryAvgAggregateInputType = {
    Batch_ID?: true
    Available_Quantity?: true
    Location_ID?: true
  }

  export type InventorySumAggregateInputType = {
    Batch_ID?: true
    Available_Quantity?: true
    Location_ID?: true
  }

  export type InventoryMinAggregateInputType = {
    Batch_ID?: true
    Available_Quantity?: true
    Location_ID?: true
  }

  export type InventoryMaxAggregateInputType = {
    Batch_ID?: true
    Available_Quantity?: true
    Location_ID?: true
  }

  export type InventoryCountAggregateInputType = {
    Batch_ID?: true
    Available_Quantity?: true
    Location_ID?: true
    _all?: true
  }

  export type InventoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Inventory to aggregate.
     */
    where?: InventoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inventories to fetch.
     */
    orderBy?: InventoryOrderByWithRelationInput | InventoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InventoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inventories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inventories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Inventories
    **/
    _count?: true | InventoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: InventoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: InventorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InventoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InventoryMaxAggregateInputType
  }

  export type GetInventoryAggregateType<T extends InventoryAggregateArgs> = {
        [P in keyof T & keyof AggregateInventory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInventory[P]>
      : GetScalarType<T[P], AggregateInventory[P]>
  }




  export type InventoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InventoryWhereInput
    orderBy?: InventoryOrderByWithAggregationInput | InventoryOrderByWithAggregationInput[]
    by: InventoryScalarFieldEnum[] | InventoryScalarFieldEnum
    having?: InventoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InventoryCountAggregateInputType | true
    _avg?: InventoryAvgAggregateInputType
    _sum?: InventorySumAggregateInputType
    _min?: InventoryMinAggregateInputType
    _max?: InventoryMaxAggregateInputType
  }

  export type InventoryGroupByOutputType = {
    Batch_ID: number
    Available_Quantity: Decimal
    Location_ID: number | null
    _count: InventoryCountAggregateOutputType | null
    _avg: InventoryAvgAggregateOutputType | null
    _sum: InventorySumAggregateOutputType | null
    _min: InventoryMinAggregateOutputType | null
    _max: InventoryMaxAggregateOutputType | null
  }

  type GetInventoryGroupByPayload<T extends InventoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InventoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InventoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InventoryGroupByOutputType[P]>
            : GetScalarType<T[P], InventoryGroupByOutputType[P]>
        }
      >
    >


  export type InventorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    Batch_ID?: boolean
    Available_Quantity?: boolean
    Location_ID?: boolean
    batch?: boolean | BatchDefaultArgs<ExtArgs>
    location?: boolean | Inventory$locationArgs<ExtArgs>
  }, ExtArgs["result"]["inventory"]>



  export type InventorySelectScalar = {
    Batch_ID?: boolean
    Available_Quantity?: boolean
    Location_ID?: boolean
  }

  export type InventoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"Batch_ID" | "Available_Quantity" | "Location_ID", ExtArgs["result"]["inventory"]>
  export type InventoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    batch?: boolean | BatchDefaultArgs<ExtArgs>
    location?: boolean | Inventory$locationArgs<ExtArgs>
  }

  export type $InventoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Inventory"
    objects: {
      batch: Prisma.$BatchPayload<ExtArgs>
      location: Prisma.$Storage_LocationPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      Batch_ID: number
      Available_Quantity: Prisma.Decimal
      Location_ID: number | null
    }, ExtArgs["result"]["inventory"]>
    composites: {}
  }

  type InventoryGetPayload<S extends boolean | null | undefined | InventoryDefaultArgs> = $Result.GetResult<Prisma.$InventoryPayload, S>

  type InventoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InventoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InventoryCountAggregateInputType | true
    }

  export interface InventoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Inventory'], meta: { name: 'Inventory' } }
    /**
     * Find zero or one Inventory that matches the filter.
     * @param {InventoryFindUniqueArgs} args - Arguments to find a Inventory
     * @example
     * // Get one Inventory
     * const inventory = await prisma.inventory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InventoryFindUniqueArgs>(args: SelectSubset<T, InventoryFindUniqueArgs<ExtArgs>>): Prisma__InventoryClient<$Result.GetResult<Prisma.$InventoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Inventory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InventoryFindUniqueOrThrowArgs} args - Arguments to find a Inventory
     * @example
     * // Get one Inventory
     * const inventory = await prisma.inventory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InventoryFindUniqueOrThrowArgs>(args: SelectSubset<T, InventoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InventoryClient<$Result.GetResult<Prisma.$InventoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Inventory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryFindFirstArgs} args - Arguments to find a Inventory
     * @example
     * // Get one Inventory
     * const inventory = await prisma.inventory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InventoryFindFirstArgs>(args?: SelectSubset<T, InventoryFindFirstArgs<ExtArgs>>): Prisma__InventoryClient<$Result.GetResult<Prisma.$InventoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Inventory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryFindFirstOrThrowArgs} args - Arguments to find a Inventory
     * @example
     * // Get one Inventory
     * const inventory = await prisma.inventory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InventoryFindFirstOrThrowArgs>(args?: SelectSubset<T, InventoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__InventoryClient<$Result.GetResult<Prisma.$InventoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Inventories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Inventories
     * const inventories = await prisma.inventory.findMany()
     * 
     * // Get first 10 Inventories
     * const inventories = await prisma.inventory.findMany({ take: 10 })
     * 
     * // Only select the `Batch_ID`
     * const inventoryWithBatch_IDOnly = await prisma.inventory.findMany({ select: { Batch_ID: true } })
     * 
     */
    findMany<T extends InventoryFindManyArgs>(args?: SelectSubset<T, InventoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InventoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Inventory.
     * @param {InventoryCreateArgs} args - Arguments to create a Inventory.
     * @example
     * // Create one Inventory
     * const Inventory = await prisma.inventory.create({
     *   data: {
     *     // ... data to create a Inventory
     *   }
     * })
     * 
     */
    create<T extends InventoryCreateArgs>(args: SelectSubset<T, InventoryCreateArgs<ExtArgs>>): Prisma__InventoryClient<$Result.GetResult<Prisma.$InventoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Inventories.
     * @param {InventoryCreateManyArgs} args - Arguments to create many Inventories.
     * @example
     * // Create many Inventories
     * const inventory = await prisma.inventory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InventoryCreateManyArgs>(args?: SelectSubset<T, InventoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Inventory.
     * @param {InventoryDeleteArgs} args - Arguments to delete one Inventory.
     * @example
     * // Delete one Inventory
     * const Inventory = await prisma.inventory.delete({
     *   where: {
     *     // ... filter to delete one Inventory
     *   }
     * })
     * 
     */
    delete<T extends InventoryDeleteArgs>(args: SelectSubset<T, InventoryDeleteArgs<ExtArgs>>): Prisma__InventoryClient<$Result.GetResult<Prisma.$InventoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Inventory.
     * @param {InventoryUpdateArgs} args - Arguments to update one Inventory.
     * @example
     * // Update one Inventory
     * const inventory = await prisma.inventory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InventoryUpdateArgs>(args: SelectSubset<T, InventoryUpdateArgs<ExtArgs>>): Prisma__InventoryClient<$Result.GetResult<Prisma.$InventoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Inventories.
     * @param {InventoryDeleteManyArgs} args - Arguments to filter Inventories to delete.
     * @example
     * // Delete a few Inventories
     * const { count } = await prisma.inventory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InventoryDeleteManyArgs>(args?: SelectSubset<T, InventoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Inventories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Inventories
     * const inventory = await prisma.inventory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InventoryUpdateManyArgs>(args: SelectSubset<T, InventoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Inventory.
     * @param {InventoryUpsertArgs} args - Arguments to update or create a Inventory.
     * @example
     * // Update or create a Inventory
     * const inventory = await prisma.inventory.upsert({
     *   create: {
     *     // ... data to create a Inventory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Inventory we want to update
     *   }
     * })
     */
    upsert<T extends InventoryUpsertArgs>(args: SelectSubset<T, InventoryUpsertArgs<ExtArgs>>): Prisma__InventoryClient<$Result.GetResult<Prisma.$InventoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Inventories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryCountArgs} args - Arguments to filter Inventories to count.
     * @example
     * // Count the number of Inventories
     * const count = await prisma.inventory.count({
     *   where: {
     *     // ... the filter for the Inventories we want to count
     *   }
     * })
    **/
    count<T extends InventoryCountArgs>(
      args?: Subset<T, InventoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InventoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Inventory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends InventoryAggregateArgs>(args: Subset<T, InventoryAggregateArgs>): Prisma.PrismaPromise<GetInventoryAggregateType<T>>

    /**
     * Group by Inventory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends InventoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InventoryGroupByArgs['orderBy'] }
        : { orderBy?: InventoryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, InventoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInventoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Inventory model
   */
  readonly fields: InventoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Inventory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InventoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    batch<T extends BatchDefaultArgs<ExtArgs> = {}>(args?: Subset<T, BatchDefaultArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    location<T extends Inventory$locationArgs<ExtArgs> = {}>(args?: Subset<T, Inventory$locationArgs<ExtArgs>>): Prisma__Storage_LocationClient<$Result.GetResult<Prisma.$Storage_LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Inventory model
   */
  interface InventoryFieldRefs {
    readonly Batch_ID: FieldRef<"Inventory", 'Int'>
    readonly Available_Quantity: FieldRef<"Inventory", 'Decimal'>
    readonly Location_ID: FieldRef<"Inventory", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Inventory findUnique
   */
  export type InventoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inventory
     */
    select?: InventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inventory
     */
    omit?: InventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryInclude<ExtArgs> | null
    /**
     * Filter, which Inventory to fetch.
     */
    where: InventoryWhereUniqueInput
  }

  /**
   * Inventory findUniqueOrThrow
   */
  export type InventoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inventory
     */
    select?: InventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inventory
     */
    omit?: InventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryInclude<ExtArgs> | null
    /**
     * Filter, which Inventory to fetch.
     */
    where: InventoryWhereUniqueInput
  }

  /**
   * Inventory findFirst
   */
  export type InventoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inventory
     */
    select?: InventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inventory
     */
    omit?: InventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryInclude<ExtArgs> | null
    /**
     * Filter, which Inventory to fetch.
     */
    where?: InventoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inventories to fetch.
     */
    orderBy?: InventoryOrderByWithRelationInput | InventoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Inventories.
     */
    cursor?: InventoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inventories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inventories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Inventories.
     */
    distinct?: InventoryScalarFieldEnum | InventoryScalarFieldEnum[]
  }

  /**
   * Inventory findFirstOrThrow
   */
  export type InventoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inventory
     */
    select?: InventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inventory
     */
    omit?: InventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryInclude<ExtArgs> | null
    /**
     * Filter, which Inventory to fetch.
     */
    where?: InventoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inventories to fetch.
     */
    orderBy?: InventoryOrderByWithRelationInput | InventoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Inventories.
     */
    cursor?: InventoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inventories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inventories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Inventories.
     */
    distinct?: InventoryScalarFieldEnum | InventoryScalarFieldEnum[]
  }

  /**
   * Inventory findMany
   */
  export type InventoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inventory
     */
    select?: InventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inventory
     */
    omit?: InventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryInclude<ExtArgs> | null
    /**
     * Filter, which Inventories to fetch.
     */
    where?: InventoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inventories to fetch.
     */
    orderBy?: InventoryOrderByWithRelationInput | InventoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Inventories.
     */
    cursor?: InventoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inventories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inventories.
     */
    skip?: number
    distinct?: InventoryScalarFieldEnum | InventoryScalarFieldEnum[]
  }

  /**
   * Inventory create
   */
  export type InventoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inventory
     */
    select?: InventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inventory
     */
    omit?: InventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryInclude<ExtArgs> | null
    /**
     * The data needed to create a Inventory.
     */
    data: XOR<InventoryCreateInput, InventoryUncheckedCreateInput>
  }

  /**
   * Inventory createMany
   */
  export type InventoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Inventories.
     */
    data: InventoryCreateManyInput | InventoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Inventory update
   */
  export type InventoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inventory
     */
    select?: InventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inventory
     */
    omit?: InventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryInclude<ExtArgs> | null
    /**
     * The data needed to update a Inventory.
     */
    data: XOR<InventoryUpdateInput, InventoryUncheckedUpdateInput>
    /**
     * Choose, which Inventory to update.
     */
    where: InventoryWhereUniqueInput
  }

  /**
   * Inventory updateMany
   */
  export type InventoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Inventories.
     */
    data: XOR<InventoryUpdateManyMutationInput, InventoryUncheckedUpdateManyInput>
    /**
     * Filter which Inventories to update
     */
    where?: InventoryWhereInput
    /**
     * Limit how many Inventories to update.
     */
    limit?: number
  }

  /**
   * Inventory upsert
   */
  export type InventoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inventory
     */
    select?: InventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inventory
     */
    omit?: InventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryInclude<ExtArgs> | null
    /**
     * The filter to search for the Inventory to update in case it exists.
     */
    where: InventoryWhereUniqueInput
    /**
     * In case the Inventory found by the `where` argument doesn't exist, create a new Inventory with this data.
     */
    create: XOR<InventoryCreateInput, InventoryUncheckedCreateInput>
    /**
     * In case the Inventory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InventoryUpdateInput, InventoryUncheckedUpdateInput>
  }

  /**
   * Inventory delete
   */
  export type InventoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inventory
     */
    select?: InventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inventory
     */
    omit?: InventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryInclude<ExtArgs> | null
    /**
     * Filter which Inventory to delete.
     */
    where: InventoryWhereUniqueInput
  }

  /**
   * Inventory deleteMany
   */
  export type InventoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Inventories to delete
     */
    where?: InventoryWhereInput
    /**
     * Limit how many Inventories to delete.
     */
    limit?: number
  }

  /**
   * Inventory.location
   */
  export type Inventory$locationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Storage_Location
     */
    select?: Storage_LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Storage_Location
     */
    omit?: Storage_LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Storage_LocationInclude<ExtArgs> | null
    where?: Storage_LocationWhereInput
  }

  /**
   * Inventory without action
   */
  export type InventoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inventory
     */
    select?: InventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inventory
     */
    omit?: InventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryInclude<ExtArgs> | null
  }


  /**
   * Model Storage_Location
   */

  export type AggregateStorage_Location = {
    _count: Storage_LocationCountAggregateOutputType | null
    _avg: Storage_LocationAvgAggregateOutputType | null
    _sum: Storage_LocationSumAggregateOutputType | null
    _min: Storage_LocationMinAggregateOutputType | null
    _max: Storage_LocationMaxAggregateOutputType | null
  }

  export type Storage_LocationAvgAggregateOutputType = {
    Location_ID: number | null
    Capacity: Decimal | null
  }

  export type Storage_LocationSumAggregateOutputType = {
    Location_ID: number | null
    Capacity: Decimal | null
  }

  export type Storage_LocationMinAggregateOutputType = {
    Location_ID: number | null
    Location_Name: string | null
    Capacity: Decimal | null
  }

  export type Storage_LocationMaxAggregateOutputType = {
    Location_ID: number | null
    Location_Name: string | null
    Capacity: Decimal | null
  }

  export type Storage_LocationCountAggregateOutputType = {
    Location_ID: number
    Location_Name: number
    Capacity: number
    _all: number
  }


  export type Storage_LocationAvgAggregateInputType = {
    Location_ID?: true
    Capacity?: true
  }

  export type Storage_LocationSumAggregateInputType = {
    Location_ID?: true
    Capacity?: true
  }

  export type Storage_LocationMinAggregateInputType = {
    Location_ID?: true
    Location_Name?: true
    Capacity?: true
  }

  export type Storage_LocationMaxAggregateInputType = {
    Location_ID?: true
    Location_Name?: true
    Capacity?: true
  }

  export type Storage_LocationCountAggregateInputType = {
    Location_ID?: true
    Location_Name?: true
    Capacity?: true
    _all?: true
  }

  export type Storage_LocationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Storage_Location to aggregate.
     */
    where?: Storage_LocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Storage_Locations to fetch.
     */
    orderBy?: Storage_LocationOrderByWithRelationInput | Storage_LocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: Storage_LocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Storage_Locations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Storage_Locations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Storage_Locations
    **/
    _count?: true | Storage_LocationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Storage_LocationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Storage_LocationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Storage_LocationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Storage_LocationMaxAggregateInputType
  }

  export type GetStorage_LocationAggregateType<T extends Storage_LocationAggregateArgs> = {
        [P in keyof T & keyof AggregateStorage_Location]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStorage_Location[P]>
      : GetScalarType<T[P], AggregateStorage_Location[P]>
  }




  export type Storage_LocationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: Storage_LocationWhereInput
    orderBy?: Storage_LocationOrderByWithAggregationInput | Storage_LocationOrderByWithAggregationInput[]
    by: Storage_LocationScalarFieldEnum[] | Storage_LocationScalarFieldEnum
    having?: Storage_LocationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Storage_LocationCountAggregateInputType | true
    _avg?: Storage_LocationAvgAggregateInputType
    _sum?: Storage_LocationSumAggregateInputType
    _min?: Storage_LocationMinAggregateInputType
    _max?: Storage_LocationMaxAggregateInputType
  }

  export type Storage_LocationGroupByOutputType = {
    Location_ID: number
    Location_Name: string
    Capacity: Decimal | null
    _count: Storage_LocationCountAggregateOutputType | null
    _avg: Storage_LocationAvgAggregateOutputType | null
    _sum: Storage_LocationSumAggregateOutputType | null
    _min: Storage_LocationMinAggregateOutputType | null
    _max: Storage_LocationMaxAggregateOutputType | null
  }

  type GetStorage_LocationGroupByPayload<T extends Storage_LocationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Storage_LocationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Storage_LocationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Storage_LocationGroupByOutputType[P]>
            : GetScalarType<T[P], Storage_LocationGroupByOutputType[P]>
        }
      >
    >


  export type Storage_LocationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    Location_ID?: boolean
    Location_Name?: boolean
    Capacity?: boolean
    inventories?: boolean | Storage_Location$inventoriesArgs<ExtArgs>
    _count?: boolean | Storage_LocationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["storage_Location"]>



  export type Storage_LocationSelectScalar = {
    Location_ID?: boolean
    Location_Name?: boolean
    Capacity?: boolean
  }

  export type Storage_LocationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"Location_ID" | "Location_Name" | "Capacity", ExtArgs["result"]["storage_Location"]>
  export type Storage_LocationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    inventories?: boolean | Storage_Location$inventoriesArgs<ExtArgs>
    _count?: boolean | Storage_LocationCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $Storage_LocationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Storage_Location"
    objects: {
      inventories: Prisma.$InventoryPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      Location_ID: number
      Location_Name: string
      Capacity: Prisma.Decimal | null
    }, ExtArgs["result"]["storage_Location"]>
    composites: {}
  }

  type Storage_LocationGetPayload<S extends boolean | null | undefined | Storage_LocationDefaultArgs> = $Result.GetResult<Prisma.$Storage_LocationPayload, S>

  type Storage_LocationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<Storage_LocationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Storage_LocationCountAggregateInputType | true
    }

  export interface Storage_LocationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Storage_Location'], meta: { name: 'Storage_Location' } }
    /**
     * Find zero or one Storage_Location that matches the filter.
     * @param {Storage_LocationFindUniqueArgs} args - Arguments to find a Storage_Location
     * @example
     * // Get one Storage_Location
     * const storage_Location = await prisma.storage_Location.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends Storage_LocationFindUniqueArgs>(args: SelectSubset<T, Storage_LocationFindUniqueArgs<ExtArgs>>): Prisma__Storage_LocationClient<$Result.GetResult<Prisma.$Storage_LocationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Storage_Location that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {Storage_LocationFindUniqueOrThrowArgs} args - Arguments to find a Storage_Location
     * @example
     * // Get one Storage_Location
     * const storage_Location = await prisma.storage_Location.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends Storage_LocationFindUniqueOrThrowArgs>(args: SelectSubset<T, Storage_LocationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__Storage_LocationClient<$Result.GetResult<Prisma.$Storage_LocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Storage_Location that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Storage_LocationFindFirstArgs} args - Arguments to find a Storage_Location
     * @example
     * // Get one Storage_Location
     * const storage_Location = await prisma.storage_Location.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends Storage_LocationFindFirstArgs>(args?: SelectSubset<T, Storage_LocationFindFirstArgs<ExtArgs>>): Prisma__Storage_LocationClient<$Result.GetResult<Prisma.$Storage_LocationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Storage_Location that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Storage_LocationFindFirstOrThrowArgs} args - Arguments to find a Storage_Location
     * @example
     * // Get one Storage_Location
     * const storage_Location = await prisma.storage_Location.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends Storage_LocationFindFirstOrThrowArgs>(args?: SelectSubset<T, Storage_LocationFindFirstOrThrowArgs<ExtArgs>>): Prisma__Storage_LocationClient<$Result.GetResult<Prisma.$Storage_LocationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Storage_Locations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Storage_LocationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Storage_Locations
     * const storage_Locations = await prisma.storage_Location.findMany()
     * 
     * // Get first 10 Storage_Locations
     * const storage_Locations = await prisma.storage_Location.findMany({ take: 10 })
     * 
     * // Only select the `Location_ID`
     * const storage_LocationWithLocation_IDOnly = await prisma.storage_Location.findMany({ select: { Location_ID: true } })
     * 
     */
    findMany<T extends Storage_LocationFindManyArgs>(args?: SelectSubset<T, Storage_LocationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Storage_LocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Storage_Location.
     * @param {Storage_LocationCreateArgs} args - Arguments to create a Storage_Location.
     * @example
     * // Create one Storage_Location
     * const Storage_Location = await prisma.storage_Location.create({
     *   data: {
     *     // ... data to create a Storage_Location
     *   }
     * })
     * 
     */
    create<T extends Storage_LocationCreateArgs>(args: SelectSubset<T, Storage_LocationCreateArgs<ExtArgs>>): Prisma__Storage_LocationClient<$Result.GetResult<Prisma.$Storage_LocationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Storage_Locations.
     * @param {Storage_LocationCreateManyArgs} args - Arguments to create many Storage_Locations.
     * @example
     * // Create many Storage_Locations
     * const storage_Location = await prisma.storage_Location.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends Storage_LocationCreateManyArgs>(args?: SelectSubset<T, Storage_LocationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Storage_Location.
     * @param {Storage_LocationDeleteArgs} args - Arguments to delete one Storage_Location.
     * @example
     * // Delete one Storage_Location
     * const Storage_Location = await prisma.storage_Location.delete({
     *   where: {
     *     // ... filter to delete one Storage_Location
     *   }
     * })
     * 
     */
    delete<T extends Storage_LocationDeleteArgs>(args: SelectSubset<T, Storage_LocationDeleteArgs<ExtArgs>>): Prisma__Storage_LocationClient<$Result.GetResult<Prisma.$Storage_LocationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Storage_Location.
     * @param {Storage_LocationUpdateArgs} args - Arguments to update one Storage_Location.
     * @example
     * // Update one Storage_Location
     * const storage_Location = await prisma.storage_Location.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends Storage_LocationUpdateArgs>(args: SelectSubset<T, Storage_LocationUpdateArgs<ExtArgs>>): Prisma__Storage_LocationClient<$Result.GetResult<Prisma.$Storage_LocationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Storage_Locations.
     * @param {Storage_LocationDeleteManyArgs} args - Arguments to filter Storage_Locations to delete.
     * @example
     * // Delete a few Storage_Locations
     * const { count } = await prisma.storage_Location.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends Storage_LocationDeleteManyArgs>(args?: SelectSubset<T, Storage_LocationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Storage_Locations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Storage_LocationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Storage_Locations
     * const storage_Location = await prisma.storage_Location.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends Storage_LocationUpdateManyArgs>(args: SelectSubset<T, Storage_LocationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Storage_Location.
     * @param {Storage_LocationUpsertArgs} args - Arguments to update or create a Storage_Location.
     * @example
     * // Update or create a Storage_Location
     * const storage_Location = await prisma.storage_Location.upsert({
     *   create: {
     *     // ... data to create a Storage_Location
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Storage_Location we want to update
     *   }
     * })
     */
    upsert<T extends Storage_LocationUpsertArgs>(args: SelectSubset<T, Storage_LocationUpsertArgs<ExtArgs>>): Prisma__Storage_LocationClient<$Result.GetResult<Prisma.$Storage_LocationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Storage_Locations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Storage_LocationCountArgs} args - Arguments to filter Storage_Locations to count.
     * @example
     * // Count the number of Storage_Locations
     * const count = await prisma.storage_Location.count({
     *   where: {
     *     // ... the filter for the Storage_Locations we want to count
     *   }
     * })
    **/
    count<T extends Storage_LocationCountArgs>(
      args?: Subset<T, Storage_LocationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Storage_LocationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Storage_Location.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Storage_LocationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Storage_LocationAggregateArgs>(args: Subset<T, Storage_LocationAggregateArgs>): Prisma.PrismaPromise<GetStorage_LocationAggregateType<T>>

    /**
     * Group by Storage_Location.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Storage_LocationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends Storage_LocationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: Storage_LocationGroupByArgs['orderBy'] }
        : { orderBy?: Storage_LocationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, Storage_LocationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStorage_LocationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Storage_Location model
   */
  readonly fields: Storage_LocationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Storage_Location.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__Storage_LocationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    inventories<T extends Storage_Location$inventoriesArgs<ExtArgs> = {}>(args?: Subset<T, Storage_Location$inventoriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InventoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Storage_Location model
   */
  interface Storage_LocationFieldRefs {
    readonly Location_ID: FieldRef<"Storage_Location", 'Int'>
    readonly Location_Name: FieldRef<"Storage_Location", 'String'>
    readonly Capacity: FieldRef<"Storage_Location", 'Decimal'>
  }
    

  // Custom InputTypes
  /**
   * Storage_Location findUnique
   */
  export type Storage_LocationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Storage_Location
     */
    select?: Storage_LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Storage_Location
     */
    omit?: Storage_LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Storage_LocationInclude<ExtArgs> | null
    /**
     * Filter, which Storage_Location to fetch.
     */
    where: Storage_LocationWhereUniqueInput
  }

  /**
   * Storage_Location findUniqueOrThrow
   */
  export type Storage_LocationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Storage_Location
     */
    select?: Storage_LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Storage_Location
     */
    omit?: Storage_LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Storage_LocationInclude<ExtArgs> | null
    /**
     * Filter, which Storage_Location to fetch.
     */
    where: Storage_LocationWhereUniqueInput
  }

  /**
   * Storage_Location findFirst
   */
  export type Storage_LocationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Storage_Location
     */
    select?: Storage_LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Storage_Location
     */
    omit?: Storage_LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Storage_LocationInclude<ExtArgs> | null
    /**
     * Filter, which Storage_Location to fetch.
     */
    where?: Storage_LocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Storage_Locations to fetch.
     */
    orderBy?: Storage_LocationOrderByWithRelationInput | Storage_LocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Storage_Locations.
     */
    cursor?: Storage_LocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Storage_Locations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Storage_Locations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Storage_Locations.
     */
    distinct?: Storage_LocationScalarFieldEnum | Storage_LocationScalarFieldEnum[]
  }

  /**
   * Storage_Location findFirstOrThrow
   */
  export type Storage_LocationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Storage_Location
     */
    select?: Storage_LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Storage_Location
     */
    omit?: Storage_LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Storage_LocationInclude<ExtArgs> | null
    /**
     * Filter, which Storage_Location to fetch.
     */
    where?: Storage_LocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Storage_Locations to fetch.
     */
    orderBy?: Storage_LocationOrderByWithRelationInput | Storage_LocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Storage_Locations.
     */
    cursor?: Storage_LocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Storage_Locations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Storage_Locations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Storage_Locations.
     */
    distinct?: Storage_LocationScalarFieldEnum | Storage_LocationScalarFieldEnum[]
  }

  /**
   * Storage_Location findMany
   */
  export type Storage_LocationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Storage_Location
     */
    select?: Storage_LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Storage_Location
     */
    omit?: Storage_LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Storage_LocationInclude<ExtArgs> | null
    /**
     * Filter, which Storage_Locations to fetch.
     */
    where?: Storage_LocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Storage_Locations to fetch.
     */
    orderBy?: Storage_LocationOrderByWithRelationInput | Storage_LocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Storage_Locations.
     */
    cursor?: Storage_LocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Storage_Locations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Storage_Locations.
     */
    skip?: number
    distinct?: Storage_LocationScalarFieldEnum | Storage_LocationScalarFieldEnum[]
  }

  /**
   * Storage_Location create
   */
  export type Storage_LocationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Storage_Location
     */
    select?: Storage_LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Storage_Location
     */
    omit?: Storage_LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Storage_LocationInclude<ExtArgs> | null
    /**
     * The data needed to create a Storage_Location.
     */
    data: XOR<Storage_LocationCreateInput, Storage_LocationUncheckedCreateInput>
  }

  /**
   * Storage_Location createMany
   */
  export type Storage_LocationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Storage_Locations.
     */
    data: Storage_LocationCreateManyInput | Storage_LocationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Storage_Location update
   */
  export type Storage_LocationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Storage_Location
     */
    select?: Storage_LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Storage_Location
     */
    omit?: Storage_LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Storage_LocationInclude<ExtArgs> | null
    /**
     * The data needed to update a Storage_Location.
     */
    data: XOR<Storage_LocationUpdateInput, Storage_LocationUncheckedUpdateInput>
    /**
     * Choose, which Storage_Location to update.
     */
    where: Storage_LocationWhereUniqueInput
  }

  /**
   * Storage_Location updateMany
   */
  export type Storage_LocationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Storage_Locations.
     */
    data: XOR<Storage_LocationUpdateManyMutationInput, Storage_LocationUncheckedUpdateManyInput>
    /**
     * Filter which Storage_Locations to update
     */
    where?: Storage_LocationWhereInput
    /**
     * Limit how many Storage_Locations to update.
     */
    limit?: number
  }

  /**
   * Storage_Location upsert
   */
  export type Storage_LocationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Storage_Location
     */
    select?: Storage_LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Storage_Location
     */
    omit?: Storage_LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Storage_LocationInclude<ExtArgs> | null
    /**
     * The filter to search for the Storage_Location to update in case it exists.
     */
    where: Storage_LocationWhereUniqueInput
    /**
     * In case the Storage_Location found by the `where` argument doesn't exist, create a new Storage_Location with this data.
     */
    create: XOR<Storage_LocationCreateInput, Storage_LocationUncheckedCreateInput>
    /**
     * In case the Storage_Location was found with the provided `where` argument, update it with this data.
     */
    update: XOR<Storage_LocationUpdateInput, Storage_LocationUncheckedUpdateInput>
  }

  /**
   * Storage_Location delete
   */
  export type Storage_LocationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Storage_Location
     */
    select?: Storage_LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Storage_Location
     */
    omit?: Storage_LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Storage_LocationInclude<ExtArgs> | null
    /**
     * Filter which Storage_Location to delete.
     */
    where: Storage_LocationWhereUniqueInput
  }

  /**
   * Storage_Location deleteMany
   */
  export type Storage_LocationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Storage_Locations to delete
     */
    where?: Storage_LocationWhereInput
    /**
     * Limit how many Storage_Locations to delete.
     */
    limit?: number
  }

  /**
   * Storage_Location.inventories
   */
  export type Storage_Location$inventoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inventory
     */
    select?: InventorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inventory
     */
    omit?: InventoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryInclude<ExtArgs> | null
    where?: InventoryWhereInput
    orderBy?: InventoryOrderByWithRelationInput | InventoryOrderByWithRelationInput[]
    cursor?: InventoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: InventoryScalarFieldEnum | InventoryScalarFieldEnum[]
  }

  /**
   * Storage_Location without action
   */
  export type Storage_LocationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Storage_Location
     */
    select?: Storage_LocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Storage_Location
     */
    omit?: Storage_LocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Storage_LocationInclude<ExtArgs> | null
  }


  /**
   * Model Customer
   */

  export type AggregateCustomer = {
    _count: CustomerCountAggregateOutputType | null
    _avg: CustomerAvgAggregateOutputType | null
    _sum: CustomerSumAggregateOutputType | null
    _min: CustomerMinAggregateOutputType | null
    _max: CustomerMaxAggregateOutputType | null
  }

  export type CustomerAvgAggregateOutputType = {
    Customer_ID: number | null
  }

  export type CustomerSumAggregateOutputType = {
    Customer_ID: number | null
  }

  export type CustomerMinAggregateOutputType = {
    Customer_ID: number | null
    Customer_Name: string | null
    Country: string | null
    Contact_Info: string | null
  }

  export type CustomerMaxAggregateOutputType = {
    Customer_ID: number | null
    Customer_Name: string | null
    Country: string | null
    Contact_Info: string | null
  }

  export type CustomerCountAggregateOutputType = {
    Customer_ID: number
    Customer_Name: number
    Country: number
    Contact_Info: number
    _all: number
  }


  export type CustomerAvgAggregateInputType = {
    Customer_ID?: true
  }

  export type CustomerSumAggregateInputType = {
    Customer_ID?: true
  }

  export type CustomerMinAggregateInputType = {
    Customer_ID?: true
    Customer_Name?: true
    Country?: true
    Contact_Info?: true
  }

  export type CustomerMaxAggregateInputType = {
    Customer_ID?: true
    Customer_Name?: true
    Country?: true
    Contact_Info?: true
  }

  export type CustomerCountAggregateInputType = {
    Customer_ID?: true
    Customer_Name?: true
    Country?: true
    Contact_Info?: true
    _all?: true
  }

  export type CustomerAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Customer to aggregate.
     */
    where?: CustomerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Customers to fetch.
     */
    orderBy?: CustomerOrderByWithRelationInput | CustomerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CustomerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Customers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Customers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Customers
    **/
    _count?: true | CustomerCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CustomerAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CustomerSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CustomerMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CustomerMaxAggregateInputType
  }

  export type GetCustomerAggregateType<T extends CustomerAggregateArgs> = {
        [P in keyof T & keyof AggregateCustomer]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCustomer[P]>
      : GetScalarType<T[P], AggregateCustomer[P]>
  }




  export type CustomerGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CustomerWhereInput
    orderBy?: CustomerOrderByWithAggregationInput | CustomerOrderByWithAggregationInput[]
    by: CustomerScalarFieldEnum[] | CustomerScalarFieldEnum
    having?: CustomerScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CustomerCountAggregateInputType | true
    _avg?: CustomerAvgAggregateInputType
    _sum?: CustomerSumAggregateInputType
    _min?: CustomerMinAggregateInputType
    _max?: CustomerMaxAggregateInputType
  }

  export type CustomerGroupByOutputType = {
    Customer_ID: number
    Customer_Name: string
    Country: string | null
    Contact_Info: string | null
    _count: CustomerCountAggregateOutputType | null
    _avg: CustomerAvgAggregateOutputType | null
    _sum: CustomerSumAggregateOutputType | null
    _min: CustomerMinAggregateOutputType | null
    _max: CustomerMaxAggregateOutputType | null
  }

  type GetCustomerGroupByPayload<T extends CustomerGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CustomerGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CustomerGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CustomerGroupByOutputType[P]>
            : GetScalarType<T[P], CustomerGroupByOutputType[P]>
        }
      >
    >


  export type CustomerSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    Customer_ID?: boolean
    Customer_Name?: boolean
    Country?: boolean
    Contact_Info?: boolean
    orders?: boolean | Customer$ordersArgs<ExtArgs>
    _count?: boolean | CustomerCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["customer"]>



  export type CustomerSelectScalar = {
    Customer_ID?: boolean
    Customer_Name?: boolean
    Country?: boolean
    Contact_Info?: boolean
  }

  export type CustomerOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"Customer_ID" | "Customer_Name" | "Country" | "Contact_Info", ExtArgs["result"]["customer"]>
  export type CustomerInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    orders?: boolean | Customer$ordersArgs<ExtArgs>
    _count?: boolean | CustomerCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $CustomerPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Customer"
    objects: {
      orders: Prisma.$Export_OrderPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      Customer_ID: number
      Customer_Name: string
      Country: string | null
      Contact_Info: string | null
    }, ExtArgs["result"]["customer"]>
    composites: {}
  }

  type CustomerGetPayload<S extends boolean | null | undefined | CustomerDefaultArgs> = $Result.GetResult<Prisma.$CustomerPayload, S>

  type CustomerCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CustomerFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CustomerCountAggregateInputType | true
    }

  export interface CustomerDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Customer'], meta: { name: 'Customer' } }
    /**
     * Find zero or one Customer that matches the filter.
     * @param {CustomerFindUniqueArgs} args - Arguments to find a Customer
     * @example
     * // Get one Customer
     * const customer = await prisma.customer.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CustomerFindUniqueArgs>(args: SelectSubset<T, CustomerFindUniqueArgs<ExtArgs>>): Prisma__CustomerClient<$Result.GetResult<Prisma.$CustomerPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Customer that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CustomerFindUniqueOrThrowArgs} args - Arguments to find a Customer
     * @example
     * // Get one Customer
     * const customer = await prisma.customer.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CustomerFindUniqueOrThrowArgs>(args: SelectSubset<T, CustomerFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CustomerClient<$Result.GetResult<Prisma.$CustomerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Customer that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerFindFirstArgs} args - Arguments to find a Customer
     * @example
     * // Get one Customer
     * const customer = await prisma.customer.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CustomerFindFirstArgs>(args?: SelectSubset<T, CustomerFindFirstArgs<ExtArgs>>): Prisma__CustomerClient<$Result.GetResult<Prisma.$CustomerPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Customer that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerFindFirstOrThrowArgs} args - Arguments to find a Customer
     * @example
     * // Get one Customer
     * const customer = await prisma.customer.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CustomerFindFirstOrThrowArgs>(args?: SelectSubset<T, CustomerFindFirstOrThrowArgs<ExtArgs>>): Prisma__CustomerClient<$Result.GetResult<Prisma.$CustomerPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Customers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Customers
     * const customers = await prisma.customer.findMany()
     * 
     * // Get first 10 Customers
     * const customers = await prisma.customer.findMany({ take: 10 })
     * 
     * // Only select the `Customer_ID`
     * const customerWithCustomer_IDOnly = await prisma.customer.findMany({ select: { Customer_ID: true } })
     * 
     */
    findMany<T extends CustomerFindManyArgs>(args?: SelectSubset<T, CustomerFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CustomerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Customer.
     * @param {CustomerCreateArgs} args - Arguments to create a Customer.
     * @example
     * // Create one Customer
     * const Customer = await prisma.customer.create({
     *   data: {
     *     // ... data to create a Customer
     *   }
     * })
     * 
     */
    create<T extends CustomerCreateArgs>(args: SelectSubset<T, CustomerCreateArgs<ExtArgs>>): Prisma__CustomerClient<$Result.GetResult<Prisma.$CustomerPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Customers.
     * @param {CustomerCreateManyArgs} args - Arguments to create many Customers.
     * @example
     * // Create many Customers
     * const customer = await prisma.customer.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CustomerCreateManyArgs>(args?: SelectSubset<T, CustomerCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Customer.
     * @param {CustomerDeleteArgs} args - Arguments to delete one Customer.
     * @example
     * // Delete one Customer
     * const Customer = await prisma.customer.delete({
     *   where: {
     *     // ... filter to delete one Customer
     *   }
     * })
     * 
     */
    delete<T extends CustomerDeleteArgs>(args: SelectSubset<T, CustomerDeleteArgs<ExtArgs>>): Prisma__CustomerClient<$Result.GetResult<Prisma.$CustomerPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Customer.
     * @param {CustomerUpdateArgs} args - Arguments to update one Customer.
     * @example
     * // Update one Customer
     * const customer = await prisma.customer.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CustomerUpdateArgs>(args: SelectSubset<T, CustomerUpdateArgs<ExtArgs>>): Prisma__CustomerClient<$Result.GetResult<Prisma.$CustomerPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Customers.
     * @param {CustomerDeleteManyArgs} args - Arguments to filter Customers to delete.
     * @example
     * // Delete a few Customers
     * const { count } = await prisma.customer.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CustomerDeleteManyArgs>(args?: SelectSubset<T, CustomerDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Customers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Customers
     * const customer = await prisma.customer.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CustomerUpdateManyArgs>(args: SelectSubset<T, CustomerUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Customer.
     * @param {CustomerUpsertArgs} args - Arguments to update or create a Customer.
     * @example
     * // Update or create a Customer
     * const customer = await prisma.customer.upsert({
     *   create: {
     *     // ... data to create a Customer
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Customer we want to update
     *   }
     * })
     */
    upsert<T extends CustomerUpsertArgs>(args: SelectSubset<T, CustomerUpsertArgs<ExtArgs>>): Prisma__CustomerClient<$Result.GetResult<Prisma.$CustomerPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Customers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerCountArgs} args - Arguments to filter Customers to count.
     * @example
     * // Count the number of Customers
     * const count = await prisma.customer.count({
     *   where: {
     *     // ... the filter for the Customers we want to count
     *   }
     * })
    **/
    count<T extends CustomerCountArgs>(
      args?: Subset<T, CustomerCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CustomerCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Customer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CustomerAggregateArgs>(args: Subset<T, CustomerAggregateArgs>): Prisma.PrismaPromise<GetCustomerAggregateType<T>>

    /**
     * Group by Customer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CustomerGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CustomerGroupByArgs['orderBy'] }
        : { orderBy?: CustomerGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CustomerGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCustomerGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Customer model
   */
  readonly fields: CustomerFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Customer.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CustomerClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    orders<T extends Customer$ordersArgs<ExtArgs> = {}>(args?: Subset<T, Customer$ordersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Export_OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Customer model
   */
  interface CustomerFieldRefs {
    readonly Customer_ID: FieldRef<"Customer", 'Int'>
    readonly Customer_Name: FieldRef<"Customer", 'String'>
    readonly Country: FieldRef<"Customer", 'String'>
    readonly Contact_Info: FieldRef<"Customer", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Customer findUnique
   */
  export type CustomerFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer
     */
    select?: CustomerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customer
     */
    omit?: CustomerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerInclude<ExtArgs> | null
    /**
     * Filter, which Customer to fetch.
     */
    where: CustomerWhereUniqueInput
  }

  /**
   * Customer findUniqueOrThrow
   */
  export type CustomerFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer
     */
    select?: CustomerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customer
     */
    omit?: CustomerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerInclude<ExtArgs> | null
    /**
     * Filter, which Customer to fetch.
     */
    where: CustomerWhereUniqueInput
  }

  /**
   * Customer findFirst
   */
  export type CustomerFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer
     */
    select?: CustomerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customer
     */
    omit?: CustomerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerInclude<ExtArgs> | null
    /**
     * Filter, which Customer to fetch.
     */
    where?: CustomerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Customers to fetch.
     */
    orderBy?: CustomerOrderByWithRelationInput | CustomerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Customers.
     */
    cursor?: CustomerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Customers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Customers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Customers.
     */
    distinct?: CustomerScalarFieldEnum | CustomerScalarFieldEnum[]
  }

  /**
   * Customer findFirstOrThrow
   */
  export type CustomerFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer
     */
    select?: CustomerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customer
     */
    omit?: CustomerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerInclude<ExtArgs> | null
    /**
     * Filter, which Customer to fetch.
     */
    where?: CustomerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Customers to fetch.
     */
    orderBy?: CustomerOrderByWithRelationInput | CustomerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Customers.
     */
    cursor?: CustomerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Customers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Customers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Customers.
     */
    distinct?: CustomerScalarFieldEnum | CustomerScalarFieldEnum[]
  }

  /**
   * Customer findMany
   */
  export type CustomerFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer
     */
    select?: CustomerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customer
     */
    omit?: CustomerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerInclude<ExtArgs> | null
    /**
     * Filter, which Customers to fetch.
     */
    where?: CustomerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Customers to fetch.
     */
    orderBy?: CustomerOrderByWithRelationInput | CustomerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Customers.
     */
    cursor?: CustomerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Customers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Customers.
     */
    skip?: number
    distinct?: CustomerScalarFieldEnum | CustomerScalarFieldEnum[]
  }

  /**
   * Customer create
   */
  export type CustomerCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer
     */
    select?: CustomerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customer
     */
    omit?: CustomerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerInclude<ExtArgs> | null
    /**
     * The data needed to create a Customer.
     */
    data: XOR<CustomerCreateInput, CustomerUncheckedCreateInput>
  }

  /**
   * Customer createMany
   */
  export type CustomerCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Customers.
     */
    data: CustomerCreateManyInput | CustomerCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Customer update
   */
  export type CustomerUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer
     */
    select?: CustomerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customer
     */
    omit?: CustomerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerInclude<ExtArgs> | null
    /**
     * The data needed to update a Customer.
     */
    data: XOR<CustomerUpdateInput, CustomerUncheckedUpdateInput>
    /**
     * Choose, which Customer to update.
     */
    where: CustomerWhereUniqueInput
  }

  /**
   * Customer updateMany
   */
  export type CustomerUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Customers.
     */
    data: XOR<CustomerUpdateManyMutationInput, CustomerUncheckedUpdateManyInput>
    /**
     * Filter which Customers to update
     */
    where?: CustomerWhereInput
    /**
     * Limit how many Customers to update.
     */
    limit?: number
  }

  /**
   * Customer upsert
   */
  export type CustomerUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer
     */
    select?: CustomerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customer
     */
    omit?: CustomerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerInclude<ExtArgs> | null
    /**
     * The filter to search for the Customer to update in case it exists.
     */
    where: CustomerWhereUniqueInput
    /**
     * In case the Customer found by the `where` argument doesn't exist, create a new Customer with this data.
     */
    create: XOR<CustomerCreateInput, CustomerUncheckedCreateInput>
    /**
     * In case the Customer was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CustomerUpdateInput, CustomerUncheckedUpdateInput>
  }

  /**
   * Customer delete
   */
  export type CustomerDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer
     */
    select?: CustomerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customer
     */
    omit?: CustomerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerInclude<ExtArgs> | null
    /**
     * Filter which Customer to delete.
     */
    where: CustomerWhereUniqueInput
  }

  /**
   * Customer deleteMany
   */
  export type CustomerDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Customers to delete
     */
    where?: CustomerWhereInput
    /**
     * Limit how many Customers to delete.
     */
    limit?: number
  }

  /**
   * Customer.orders
   */
  export type Customer$ordersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_Order
     */
    select?: Export_OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export_Order
     */
    omit?: Export_OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Export_OrderInclude<ExtArgs> | null
    where?: Export_OrderWhereInput
    orderBy?: Export_OrderOrderByWithRelationInput | Export_OrderOrderByWithRelationInput[]
    cursor?: Export_OrderWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Export_OrderScalarFieldEnum | Export_OrderScalarFieldEnum[]
  }

  /**
   * Customer without action
   */
  export type CustomerDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer
     */
    select?: CustomerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customer
     */
    omit?: CustomerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerInclude<ExtArgs> | null
  }


  /**
   * Model Export_Order
   */

  export type AggregateExport_Order = {
    _count: Export_OrderCountAggregateOutputType | null
    _avg: Export_OrderAvgAggregateOutputType | null
    _sum: Export_OrderSumAggregateOutputType | null
    _min: Export_OrderMinAggregateOutputType | null
    _max: Export_OrderMaxAggregateOutputType | null
  }

  export type Export_OrderAvgAggregateOutputType = {
    Order_ID: number | null
    Customer_ID: number | null
  }

  export type Export_OrderSumAggregateOutputType = {
    Order_ID: number | null
    Customer_ID: number | null
  }

  export type Export_OrderMinAggregateOutputType = {
    Order_ID: number | null
    Customer_ID: number | null
    Order_Date: Date | null
    Shipping_Date: Date | null
    Status: string | null
  }

  export type Export_OrderMaxAggregateOutputType = {
    Order_ID: number | null
    Customer_ID: number | null
    Order_Date: Date | null
    Shipping_Date: Date | null
    Status: string | null
  }

  export type Export_OrderCountAggregateOutputType = {
    Order_ID: number
    Customer_ID: number
    Order_Date: number
    Shipping_Date: number
    Status: number
    _all: number
  }


  export type Export_OrderAvgAggregateInputType = {
    Order_ID?: true
    Customer_ID?: true
  }

  export type Export_OrderSumAggregateInputType = {
    Order_ID?: true
    Customer_ID?: true
  }

  export type Export_OrderMinAggregateInputType = {
    Order_ID?: true
    Customer_ID?: true
    Order_Date?: true
    Shipping_Date?: true
    Status?: true
  }

  export type Export_OrderMaxAggregateInputType = {
    Order_ID?: true
    Customer_ID?: true
    Order_Date?: true
    Shipping_Date?: true
    Status?: true
  }

  export type Export_OrderCountAggregateInputType = {
    Order_ID?: true
    Customer_ID?: true
    Order_Date?: true
    Shipping_Date?: true
    Status?: true
    _all?: true
  }

  export type Export_OrderAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Export_Order to aggregate.
     */
    where?: Export_OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Export_Orders to fetch.
     */
    orderBy?: Export_OrderOrderByWithRelationInput | Export_OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: Export_OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Export_Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Export_Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Export_Orders
    **/
    _count?: true | Export_OrderCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Export_OrderAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Export_OrderSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Export_OrderMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Export_OrderMaxAggregateInputType
  }

  export type GetExport_OrderAggregateType<T extends Export_OrderAggregateArgs> = {
        [P in keyof T & keyof AggregateExport_Order]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateExport_Order[P]>
      : GetScalarType<T[P], AggregateExport_Order[P]>
  }




  export type Export_OrderGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: Export_OrderWhereInput
    orderBy?: Export_OrderOrderByWithAggregationInput | Export_OrderOrderByWithAggregationInput[]
    by: Export_OrderScalarFieldEnum[] | Export_OrderScalarFieldEnum
    having?: Export_OrderScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Export_OrderCountAggregateInputType | true
    _avg?: Export_OrderAvgAggregateInputType
    _sum?: Export_OrderSumAggregateInputType
    _min?: Export_OrderMinAggregateInputType
    _max?: Export_OrderMaxAggregateInputType
  }

  export type Export_OrderGroupByOutputType = {
    Order_ID: number
    Customer_ID: number
    Order_Date: Date
    Shipping_Date: Date | null
    Status: string
    _count: Export_OrderCountAggregateOutputType | null
    _avg: Export_OrderAvgAggregateOutputType | null
    _sum: Export_OrderSumAggregateOutputType | null
    _min: Export_OrderMinAggregateOutputType | null
    _max: Export_OrderMaxAggregateOutputType | null
  }

  type GetExport_OrderGroupByPayload<T extends Export_OrderGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Export_OrderGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Export_OrderGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Export_OrderGroupByOutputType[P]>
            : GetScalarType<T[P], Export_OrderGroupByOutputType[P]>
        }
      >
    >


  export type Export_OrderSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    Order_ID?: boolean
    Customer_ID?: boolean
    Order_Date?: boolean
    Shipping_Date?: boolean
    Status?: boolean
    customer?: boolean | CustomerDefaultArgs<ExtArgs>
    items?: boolean | Export_Order$itemsArgs<ExtArgs>
    shipments?: boolean | Export_Order$shipmentsArgs<ExtArgs>
    _count?: boolean | Export_OrderCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["export_Order"]>



  export type Export_OrderSelectScalar = {
    Order_ID?: boolean
    Customer_ID?: boolean
    Order_Date?: boolean
    Shipping_Date?: boolean
    Status?: boolean
  }

  export type Export_OrderOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"Order_ID" | "Customer_ID" | "Order_Date" | "Shipping_Date" | "Status", ExtArgs["result"]["export_Order"]>
  export type Export_OrderInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    customer?: boolean | CustomerDefaultArgs<ExtArgs>
    items?: boolean | Export_Order$itemsArgs<ExtArgs>
    shipments?: boolean | Export_Order$shipmentsArgs<ExtArgs>
    _count?: boolean | Export_OrderCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $Export_OrderPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Export_Order"
    objects: {
      customer: Prisma.$CustomerPayload<ExtArgs>
      items: Prisma.$Order_ItemPayload<ExtArgs>[]
      shipments: Prisma.$ShipmentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      Order_ID: number
      Customer_ID: number
      Order_Date: Date
      Shipping_Date: Date | null
      Status: string
    }, ExtArgs["result"]["export_Order"]>
    composites: {}
  }

  type Export_OrderGetPayload<S extends boolean | null | undefined | Export_OrderDefaultArgs> = $Result.GetResult<Prisma.$Export_OrderPayload, S>

  type Export_OrderCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<Export_OrderFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Export_OrderCountAggregateInputType | true
    }

  export interface Export_OrderDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Export_Order'], meta: { name: 'Export_Order' } }
    /**
     * Find zero or one Export_Order that matches the filter.
     * @param {Export_OrderFindUniqueArgs} args - Arguments to find a Export_Order
     * @example
     * // Get one Export_Order
     * const export_Order = await prisma.export_Order.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends Export_OrderFindUniqueArgs>(args: SelectSubset<T, Export_OrderFindUniqueArgs<ExtArgs>>): Prisma__Export_OrderClient<$Result.GetResult<Prisma.$Export_OrderPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Export_Order that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {Export_OrderFindUniqueOrThrowArgs} args - Arguments to find a Export_Order
     * @example
     * // Get one Export_Order
     * const export_Order = await prisma.export_Order.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends Export_OrderFindUniqueOrThrowArgs>(args: SelectSubset<T, Export_OrderFindUniqueOrThrowArgs<ExtArgs>>): Prisma__Export_OrderClient<$Result.GetResult<Prisma.$Export_OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Export_Order that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Export_OrderFindFirstArgs} args - Arguments to find a Export_Order
     * @example
     * // Get one Export_Order
     * const export_Order = await prisma.export_Order.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends Export_OrderFindFirstArgs>(args?: SelectSubset<T, Export_OrderFindFirstArgs<ExtArgs>>): Prisma__Export_OrderClient<$Result.GetResult<Prisma.$Export_OrderPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Export_Order that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Export_OrderFindFirstOrThrowArgs} args - Arguments to find a Export_Order
     * @example
     * // Get one Export_Order
     * const export_Order = await prisma.export_Order.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends Export_OrderFindFirstOrThrowArgs>(args?: SelectSubset<T, Export_OrderFindFirstOrThrowArgs<ExtArgs>>): Prisma__Export_OrderClient<$Result.GetResult<Prisma.$Export_OrderPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Export_Orders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Export_OrderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Export_Orders
     * const export_Orders = await prisma.export_Order.findMany()
     * 
     * // Get first 10 Export_Orders
     * const export_Orders = await prisma.export_Order.findMany({ take: 10 })
     * 
     * // Only select the `Order_ID`
     * const export_OrderWithOrder_IDOnly = await prisma.export_Order.findMany({ select: { Order_ID: true } })
     * 
     */
    findMany<T extends Export_OrderFindManyArgs>(args?: SelectSubset<T, Export_OrderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Export_OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Export_Order.
     * @param {Export_OrderCreateArgs} args - Arguments to create a Export_Order.
     * @example
     * // Create one Export_Order
     * const Export_Order = await prisma.export_Order.create({
     *   data: {
     *     // ... data to create a Export_Order
     *   }
     * })
     * 
     */
    create<T extends Export_OrderCreateArgs>(args: SelectSubset<T, Export_OrderCreateArgs<ExtArgs>>): Prisma__Export_OrderClient<$Result.GetResult<Prisma.$Export_OrderPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Export_Orders.
     * @param {Export_OrderCreateManyArgs} args - Arguments to create many Export_Orders.
     * @example
     * // Create many Export_Orders
     * const export_Order = await prisma.export_Order.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends Export_OrderCreateManyArgs>(args?: SelectSubset<T, Export_OrderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Export_Order.
     * @param {Export_OrderDeleteArgs} args - Arguments to delete one Export_Order.
     * @example
     * // Delete one Export_Order
     * const Export_Order = await prisma.export_Order.delete({
     *   where: {
     *     // ... filter to delete one Export_Order
     *   }
     * })
     * 
     */
    delete<T extends Export_OrderDeleteArgs>(args: SelectSubset<T, Export_OrderDeleteArgs<ExtArgs>>): Prisma__Export_OrderClient<$Result.GetResult<Prisma.$Export_OrderPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Export_Order.
     * @param {Export_OrderUpdateArgs} args - Arguments to update one Export_Order.
     * @example
     * // Update one Export_Order
     * const export_Order = await prisma.export_Order.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends Export_OrderUpdateArgs>(args: SelectSubset<T, Export_OrderUpdateArgs<ExtArgs>>): Prisma__Export_OrderClient<$Result.GetResult<Prisma.$Export_OrderPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Export_Orders.
     * @param {Export_OrderDeleteManyArgs} args - Arguments to filter Export_Orders to delete.
     * @example
     * // Delete a few Export_Orders
     * const { count } = await prisma.export_Order.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends Export_OrderDeleteManyArgs>(args?: SelectSubset<T, Export_OrderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Export_Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Export_OrderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Export_Orders
     * const export_Order = await prisma.export_Order.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends Export_OrderUpdateManyArgs>(args: SelectSubset<T, Export_OrderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Export_Order.
     * @param {Export_OrderUpsertArgs} args - Arguments to update or create a Export_Order.
     * @example
     * // Update or create a Export_Order
     * const export_Order = await prisma.export_Order.upsert({
     *   create: {
     *     // ... data to create a Export_Order
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Export_Order we want to update
     *   }
     * })
     */
    upsert<T extends Export_OrderUpsertArgs>(args: SelectSubset<T, Export_OrderUpsertArgs<ExtArgs>>): Prisma__Export_OrderClient<$Result.GetResult<Prisma.$Export_OrderPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Export_Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Export_OrderCountArgs} args - Arguments to filter Export_Orders to count.
     * @example
     * // Count the number of Export_Orders
     * const count = await prisma.export_Order.count({
     *   where: {
     *     // ... the filter for the Export_Orders we want to count
     *   }
     * })
    **/
    count<T extends Export_OrderCountArgs>(
      args?: Subset<T, Export_OrderCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Export_OrderCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Export_Order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Export_OrderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Export_OrderAggregateArgs>(args: Subset<T, Export_OrderAggregateArgs>): Prisma.PrismaPromise<GetExport_OrderAggregateType<T>>

    /**
     * Group by Export_Order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Export_OrderGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends Export_OrderGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: Export_OrderGroupByArgs['orderBy'] }
        : { orderBy?: Export_OrderGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, Export_OrderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExport_OrderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Export_Order model
   */
  readonly fields: Export_OrderFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Export_Order.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__Export_OrderClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    customer<T extends CustomerDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CustomerDefaultArgs<ExtArgs>>): Prisma__CustomerClient<$Result.GetResult<Prisma.$CustomerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    items<T extends Export_Order$itemsArgs<ExtArgs> = {}>(args?: Subset<T, Export_Order$itemsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Order_ItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    shipments<T extends Export_Order$shipmentsArgs<ExtArgs> = {}>(args?: Subset<T, Export_Order$shipmentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Export_Order model
   */
  interface Export_OrderFieldRefs {
    readonly Order_ID: FieldRef<"Export_Order", 'Int'>
    readonly Customer_ID: FieldRef<"Export_Order", 'Int'>
    readonly Order_Date: FieldRef<"Export_Order", 'DateTime'>
    readonly Shipping_Date: FieldRef<"Export_Order", 'DateTime'>
    readonly Status: FieldRef<"Export_Order", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Export_Order findUnique
   */
  export type Export_OrderFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_Order
     */
    select?: Export_OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export_Order
     */
    omit?: Export_OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Export_OrderInclude<ExtArgs> | null
    /**
     * Filter, which Export_Order to fetch.
     */
    where: Export_OrderWhereUniqueInput
  }

  /**
   * Export_Order findUniqueOrThrow
   */
  export type Export_OrderFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_Order
     */
    select?: Export_OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export_Order
     */
    omit?: Export_OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Export_OrderInclude<ExtArgs> | null
    /**
     * Filter, which Export_Order to fetch.
     */
    where: Export_OrderWhereUniqueInput
  }

  /**
   * Export_Order findFirst
   */
  export type Export_OrderFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_Order
     */
    select?: Export_OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export_Order
     */
    omit?: Export_OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Export_OrderInclude<ExtArgs> | null
    /**
     * Filter, which Export_Order to fetch.
     */
    where?: Export_OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Export_Orders to fetch.
     */
    orderBy?: Export_OrderOrderByWithRelationInput | Export_OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Export_Orders.
     */
    cursor?: Export_OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Export_Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Export_Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Export_Orders.
     */
    distinct?: Export_OrderScalarFieldEnum | Export_OrderScalarFieldEnum[]
  }

  /**
   * Export_Order findFirstOrThrow
   */
  export type Export_OrderFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_Order
     */
    select?: Export_OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export_Order
     */
    omit?: Export_OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Export_OrderInclude<ExtArgs> | null
    /**
     * Filter, which Export_Order to fetch.
     */
    where?: Export_OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Export_Orders to fetch.
     */
    orderBy?: Export_OrderOrderByWithRelationInput | Export_OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Export_Orders.
     */
    cursor?: Export_OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Export_Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Export_Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Export_Orders.
     */
    distinct?: Export_OrderScalarFieldEnum | Export_OrderScalarFieldEnum[]
  }

  /**
   * Export_Order findMany
   */
  export type Export_OrderFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_Order
     */
    select?: Export_OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export_Order
     */
    omit?: Export_OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Export_OrderInclude<ExtArgs> | null
    /**
     * Filter, which Export_Orders to fetch.
     */
    where?: Export_OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Export_Orders to fetch.
     */
    orderBy?: Export_OrderOrderByWithRelationInput | Export_OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Export_Orders.
     */
    cursor?: Export_OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Export_Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Export_Orders.
     */
    skip?: number
    distinct?: Export_OrderScalarFieldEnum | Export_OrderScalarFieldEnum[]
  }

  /**
   * Export_Order create
   */
  export type Export_OrderCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_Order
     */
    select?: Export_OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export_Order
     */
    omit?: Export_OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Export_OrderInclude<ExtArgs> | null
    /**
     * The data needed to create a Export_Order.
     */
    data: XOR<Export_OrderCreateInput, Export_OrderUncheckedCreateInput>
  }

  /**
   * Export_Order createMany
   */
  export type Export_OrderCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Export_Orders.
     */
    data: Export_OrderCreateManyInput | Export_OrderCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Export_Order update
   */
  export type Export_OrderUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_Order
     */
    select?: Export_OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export_Order
     */
    omit?: Export_OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Export_OrderInclude<ExtArgs> | null
    /**
     * The data needed to update a Export_Order.
     */
    data: XOR<Export_OrderUpdateInput, Export_OrderUncheckedUpdateInput>
    /**
     * Choose, which Export_Order to update.
     */
    where: Export_OrderWhereUniqueInput
  }

  /**
   * Export_Order updateMany
   */
  export type Export_OrderUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Export_Orders.
     */
    data: XOR<Export_OrderUpdateManyMutationInput, Export_OrderUncheckedUpdateManyInput>
    /**
     * Filter which Export_Orders to update
     */
    where?: Export_OrderWhereInput
    /**
     * Limit how many Export_Orders to update.
     */
    limit?: number
  }

  /**
   * Export_Order upsert
   */
  export type Export_OrderUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_Order
     */
    select?: Export_OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export_Order
     */
    omit?: Export_OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Export_OrderInclude<ExtArgs> | null
    /**
     * The filter to search for the Export_Order to update in case it exists.
     */
    where: Export_OrderWhereUniqueInput
    /**
     * In case the Export_Order found by the `where` argument doesn't exist, create a new Export_Order with this data.
     */
    create: XOR<Export_OrderCreateInput, Export_OrderUncheckedCreateInput>
    /**
     * In case the Export_Order was found with the provided `where` argument, update it with this data.
     */
    update: XOR<Export_OrderUpdateInput, Export_OrderUncheckedUpdateInput>
  }

  /**
   * Export_Order delete
   */
  export type Export_OrderDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_Order
     */
    select?: Export_OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export_Order
     */
    omit?: Export_OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Export_OrderInclude<ExtArgs> | null
    /**
     * Filter which Export_Order to delete.
     */
    where: Export_OrderWhereUniqueInput
  }

  /**
   * Export_Order deleteMany
   */
  export type Export_OrderDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Export_Orders to delete
     */
    where?: Export_OrderWhereInput
    /**
     * Limit how many Export_Orders to delete.
     */
    limit?: number
  }

  /**
   * Export_Order.items
   */
  export type Export_Order$itemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order_Item
     */
    select?: Order_ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order_Item
     */
    omit?: Order_ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Order_ItemInclude<ExtArgs> | null
    where?: Order_ItemWhereInput
    orderBy?: Order_ItemOrderByWithRelationInput | Order_ItemOrderByWithRelationInput[]
    cursor?: Order_ItemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Order_ItemScalarFieldEnum | Order_ItemScalarFieldEnum[]
  }

  /**
   * Export_Order.shipments
   */
  export type Export_Order$shipmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
    where?: ShipmentWhereInput
    orderBy?: ShipmentOrderByWithRelationInput | ShipmentOrderByWithRelationInput[]
    cursor?: ShipmentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ShipmentScalarFieldEnum | ShipmentScalarFieldEnum[]
  }

  /**
   * Export_Order without action
   */
  export type Export_OrderDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_Order
     */
    select?: Export_OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export_Order
     */
    omit?: Export_OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Export_OrderInclude<ExtArgs> | null
  }


  /**
   * Model Order_Item
   */

  export type AggregateOrder_Item = {
    _count: Order_ItemCountAggregateOutputType | null
    _avg: Order_ItemAvgAggregateOutputType | null
    _sum: Order_ItemSumAggregateOutputType | null
    _min: Order_ItemMinAggregateOutputType | null
    _max: Order_ItemMaxAggregateOutputType | null
  }

  export type Order_ItemAvgAggregateOutputType = {
    Order_ID: number | null
    Product_ID: number | null
    Quantity: Decimal | null
    Price: Decimal | null
  }

  export type Order_ItemSumAggregateOutputType = {
    Order_ID: number | null
    Product_ID: number | null
    Quantity: Decimal | null
    Price: Decimal | null
  }

  export type Order_ItemMinAggregateOutputType = {
    Order_ID: number | null
    Product_ID: number | null
    Quantity: Decimal | null
    Price: Decimal | null
  }

  export type Order_ItemMaxAggregateOutputType = {
    Order_ID: number | null
    Product_ID: number | null
    Quantity: Decimal | null
    Price: Decimal | null
  }

  export type Order_ItemCountAggregateOutputType = {
    Order_ID: number
    Product_ID: number
    Quantity: number
    Price: number
    _all: number
  }


  export type Order_ItemAvgAggregateInputType = {
    Order_ID?: true
    Product_ID?: true
    Quantity?: true
    Price?: true
  }

  export type Order_ItemSumAggregateInputType = {
    Order_ID?: true
    Product_ID?: true
    Quantity?: true
    Price?: true
  }

  export type Order_ItemMinAggregateInputType = {
    Order_ID?: true
    Product_ID?: true
    Quantity?: true
    Price?: true
  }

  export type Order_ItemMaxAggregateInputType = {
    Order_ID?: true
    Product_ID?: true
    Quantity?: true
    Price?: true
  }

  export type Order_ItemCountAggregateInputType = {
    Order_ID?: true
    Product_ID?: true
    Quantity?: true
    Price?: true
    _all?: true
  }

  export type Order_ItemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Order_Item to aggregate.
     */
    where?: Order_ItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Order_Items to fetch.
     */
    orderBy?: Order_ItemOrderByWithRelationInput | Order_ItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: Order_ItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Order_Items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Order_Items.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Order_Items
    **/
    _count?: true | Order_ItemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Order_ItemAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Order_ItemSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Order_ItemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Order_ItemMaxAggregateInputType
  }

  export type GetOrder_ItemAggregateType<T extends Order_ItemAggregateArgs> = {
        [P in keyof T & keyof AggregateOrder_Item]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrder_Item[P]>
      : GetScalarType<T[P], AggregateOrder_Item[P]>
  }




  export type Order_ItemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: Order_ItemWhereInput
    orderBy?: Order_ItemOrderByWithAggregationInput | Order_ItemOrderByWithAggregationInput[]
    by: Order_ItemScalarFieldEnum[] | Order_ItemScalarFieldEnum
    having?: Order_ItemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Order_ItemCountAggregateInputType | true
    _avg?: Order_ItemAvgAggregateInputType
    _sum?: Order_ItemSumAggregateInputType
    _min?: Order_ItemMinAggregateInputType
    _max?: Order_ItemMaxAggregateInputType
  }

  export type Order_ItemGroupByOutputType = {
    Order_ID: number
    Product_ID: number
    Quantity: Decimal
    Price: Decimal
    _count: Order_ItemCountAggregateOutputType | null
    _avg: Order_ItemAvgAggregateOutputType | null
    _sum: Order_ItemSumAggregateOutputType | null
    _min: Order_ItemMinAggregateOutputType | null
    _max: Order_ItemMaxAggregateOutputType | null
  }

  type GetOrder_ItemGroupByPayload<T extends Order_ItemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Order_ItemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Order_ItemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Order_ItemGroupByOutputType[P]>
            : GetScalarType<T[P], Order_ItemGroupByOutputType[P]>
        }
      >
    >


  export type Order_ItemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    Order_ID?: boolean
    Product_ID?: boolean
    Quantity?: boolean
    Price?: boolean
    order?: boolean | Export_OrderDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["order_Item"]>



  export type Order_ItemSelectScalar = {
    Order_ID?: boolean
    Product_ID?: boolean
    Quantity?: boolean
    Price?: boolean
  }

  export type Order_ItemOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"Order_ID" | "Product_ID" | "Quantity" | "Price", ExtArgs["result"]["order_Item"]>
  export type Order_ItemInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    order?: boolean | Export_OrderDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }

  export type $Order_ItemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Order_Item"
    objects: {
      order: Prisma.$Export_OrderPayload<ExtArgs>
      product: Prisma.$ProductPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      Order_ID: number
      Product_ID: number
      Quantity: Prisma.Decimal
      Price: Prisma.Decimal
    }, ExtArgs["result"]["order_Item"]>
    composites: {}
  }

  type Order_ItemGetPayload<S extends boolean | null | undefined | Order_ItemDefaultArgs> = $Result.GetResult<Prisma.$Order_ItemPayload, S>

  type Order_ItemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<Order_ItemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Order_ItemCountAggregateInputType | true
    }

  export interface Order_ItemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Order_Item'], meta: { name: 'Order_Item' } }
    /**
     * Find zero or one Order_Item that matches the filter.
     * @param {Order_ItemFindUniqueArgs} args - Arguments to find a Order_Item
     * @example
     * // Get one Order_Item
     * const order_Item = await prisma.order_Item.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends Order_ItemFindUniqueArgs>(args: SelectSubset<T, Order_ItemFindUniqueArgs<ExtArgs>>): Prisma__Order_ItemClient<$Result.GetResult<Prisma.$Order_ItemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Order_Item that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {Order_ItemFindUniqueOrThrowArgs} args - Arguments to find a Order_Item
     * @example
     * // Get one Order_Item
     * const order_Item = await prisma.order_Item.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends Order_ItemFindUniqueOrThrowArgs>(args: SelectSubset<T, Order_ItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__Order_ItemClient<$Result.GetResult<Prisma.$Order_ItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Order_Item that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Order_ItemFindFirstArgs} args - Arguments to find a Order_Item
     * @example
     * // Get one Order_Item
     * const order_Item = await prisma.order_Item.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends Order_ItemFindFirstArgs>(args?: SelectSubset<T, Order_ItemFindFirstArgs<ExtArgs>>): Prisma__Order_ItemClient<$Result.GetResult<Prisma.$Order_ItemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Order_Item that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Order_ItemFindFirstOrThrowArgs} args - Arguments to find a Order_Item
     * @example
     * // Get one Order_Item
     * const order_Item = await prisma.order_Item.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends Order_ItemFindFirstOrThrowArgs>(args?: SelectSubset<T, Order_ItemFindFirstOrThrowArgs<ExtArgs>>): Prisma__Order_ItemClient<$Result.GetResult<Prisma.$Order_ItemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Order_Items that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Order_ItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Order_Items
     * const order_Items = await prisma.order_Item.findMany()
     * 
     * // Get first 10 Order_Items
     * const order_Items = await prisma.order_Item.findMany({ take: 10 })
     * 
     * // Only select the `Order_ID`
     * const order_ItemWithOrder_IDOnly = await prisma.order_Item.findMany({ select: { Order_ID: true } })
     * 
     */
    findMany<T extends Order_ItemFindManyArgs>(args?: SelectSubset<T, Order_ItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Order_ItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Order_Item.
     * @param {Order_ItemCreateArgs} args - Arguments to create a Order_Item.
     * @example
     * // Create one Order_Item
     * const Order_Item = await prisma.order_Item.create({
     *   data: {
     *     // ... data to create a Order_Item
     *   }
     * })
     * 
     */
    create<T extends Order_ItemCreateArgs>(args: SelectSubset<T, Order_ItemCreateArgs<ExtArgs>>): Prisma__Order_ItemClient<$Result.GetResult<Prisma.$Order_ItemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Order_Items.
     * @param {Order_ItemCreateManyArgs} args - Arguments to create many Order_Items.
     * @example
     * // Create many Order_Items
     * const order_Item = await prisma.order_Item.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends Order_ItemCreateManyArgs>(args?: SelectSubset<T, Order_ItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Order_Item.
     * @param {Order_ItemDeleteArgs} args - Arguments to delete one Order_Item.
     * @example
     * // Delete one Order_Item
     * const Order_Item = await prisma.order_Item.delete({
     *   where: {
     *     // ... filter to delete one Order_Item
     *   }
     * })
     * 
     */
    delete<T extends Order_ItemDeleteArgs>(args: SelectSubset<T, Order_ItemDeleteArgs<ExtArgs>>): Prisma__Order_ItemClient<$Result.GetResult<Prisma.$Order_ItemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Order_Item.
     * @param {Order_ItemUpdateArgs} args - Arguments to update one Order_Item.
     * @example
     * // Update one Order_Item
     * const order_Item = await prisma.order_Item.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends Order_ItemUpdateArgs>(args: SelectSubset<T, Order_ItemUpdateArgs<ExtArgs>>): Prisma__Order_ItemClient<$Result.GetResult<Prisma.$Order_ItemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Order_Items.
     * @param {Order_ItemDeleteManyArgs} args - Arguments to filter Order_Items to delete.
     * @example
     * // Delete a few Order_Items
     * const { count } = await prisma.order_Item.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends Order_ItemDeleteManyArgs>(args?: SelectSubset<T, Order_ItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Order_Items.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Order_ItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Order_Items
     * const order_Item = await prisma.order_Item.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends Order_ItemUpdateManyArgs>(args: SelectSubset<T, Order_ItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Order_Item.
     * @param {Order_ItemUpsertArgs} args - Arguments to update or create a Order_Item.
     * @example
     * // Update or create a Order_Item
     * const order_Item = await prisma.order_Item.upsert({
     *   create: {
     *     // ... data to create a Order_Item
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Order_Item we want to update
     *   }
     * })
     */
    upsert<T extends Order_ItemUpsertArgs>(args: SelectSubset<T, Order_ItemUpsertArgs<ExtArgs>>): Prisma__Order_ItemClient<$Result.GetResult<Prisma.$Order_ItemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Order_Items.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Order_ItemCountArgs} args - Arguments to filter Order_Items to count.
     * @example
     * // Count the number of Order_Items
     * const count = await prisma.order_Item.count({
     *   where: {
     *     // ... the filter for the Order_Items we want to count
     *   }
     * })
    **/
    count<T extends Order_ItemCountArgs>(
      args?: Subset<T, Order_ItemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Order_ItemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Order_Item.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Order_ItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Order_ItemAggregateArgs>(args: Subset<T, Order_ItemAggregateArgs>): Prisma.PrismaPromise<GetOrder_ItemAggregateType<T>>

    /**
     * Group by Order_Item.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Order_ItemGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends Order_ItemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: Order_ItemGroupByArgs['orderBy'] }
        : { orderBy?: Order_ItemGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, Order_ItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrder_ItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Order_Item model
   */
  readonly fields: Order_ItemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Order_Item.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__Order_ItemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    order<T extends Export_OrderDefaultArgs<ExtArgs> = {}>(args?: Subset<T, Export_OrderDefaultArgs<ExtArgs>>): Prisma__Export_OrderClient<$Result.GetResult<Prisma.$Export_OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Order_Item model
   */
  interface Order_ItemFieldRefs {
    readonly Order_ID: FieldRef<"Order_Item", 'Int'>
    readonly Product_ID: FieldRef<"Order_Item", 'Int'>
    readonly Quantity: FieldRef<"Order_Item", 'Decimal'>
    readonly Price: FieldRef<"Order_Item", 'Decimal'>
  }
    

  // Custom InputTypes
  /**
   * Order_Item findUnique
   */
  export type Order_ItemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order_Item
     */
    select?: Order_ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order_Item
     */
    omit?: Order_ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Order_ItemInclude<ExtArgs> | null
    /**
     * Filter, which Order_Item to fetch.
     */
    where: Order_ItemWhereUniqueInput
  }

  /**
   * Order_Item findUniqueOrThrow
   */
  export type Order_ItemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order_Item
     */
    select?: Order_ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order_Item
     */
    omit?: Order_ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Order_ItemInclude<ExtArgs> | null
    /**
     * Filter, which Order_Item to fetch.
     */
    where: Order_ItemWhereUniqueInput
  }

  /**
   * Order_Item findFirst
   */
  export type Order_ItemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order_Item
     */
    select?: Order_ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order_Item
     */
    omit?: Order_ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Order_ItemInclude<ExtArgs> | null
    /**
     * Filter, which Order_Item to fetch.
     */
    where?: Order_ItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Order_Items to fetch.
     */
    orderBy?: Order_ItemOrderByWithRelationInput | Order_ItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Order_Items.
     */
    cursor?: Order_ItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Order_Items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Order_Items.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Order_Items.
     */
    distinct?: Order_ItemScalarFieldEnum | Order_ItemScalarFieldEnum[]
  }

  /**
   * Order_Item findFirstOrThrow
   */
  export type Order_ItemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order_Item
     */
    select?: Order_ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order_Item
     */
    omit?: Order_ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Order_ItemInclude<ExtArgs> | null
    /**
     * Filter, which Order_Item to fetch.
     */
    where?: Order_ItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Order_Items to fetch.
     */
    orderBy?: Order_ItemOrderByWithRelationInput | Order_ItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Order_Items.
     */
    cursor?: Order_ItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Order_Items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Order_Items.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Order_Items.
     */
    distinct?: Order_ItemScalarFieldEnum | Order_ItemScalarFieldEnum[]
  }

  /**
   * Order_Item findMany
   */
  export type Order_ItemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order_Item
     */
    select?: Order_ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order_Item
     */
    omit?: Order_ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Order_ItemInclude<ExtArgs> | null
    /**
     * Filter, which Order_Items to fetch.
     */
    where?: Order_ItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Order_Items to fetch.
     */
    orderBy?: Order_ItemOrderByWithRelationInput | Order_ItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Order_Items.
     */
    cursor?: Order_ItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Order_Items from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Order_Items.
     */
    skip?: number
    distinct?: Order_ItemScalarFieldEnum | Order_ItemScalarFieldEnum[]
  }

  /**
   * Order_Item create
   */
  export type Order_ItemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order_Item
     */
    select?: Order_ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order_Item
     */
    omit?: Order_ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Order_ItemInclude<ExtArgs> | null
    /**
     * The data needed to create a Order_Item.
     */
    data: XOR<Order_ItemCreateInput, Order_ItemUncheckedCreateInput>
  }

  /**
   * Order_Item createMany
   */
  export type Order_ItemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Order_Items.
     */
    data: Order_ItemCreateManyInput | Order_ItemCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Order_Item update
   */
  export type Order_ItemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order_Item
     */
    select?: Order_ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order_Item
     */
    omit?: Order_ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Order_ItemInclude<ExtArgs> | null
    /**
     * The data needed to update a Order_Item.
     */
    data: XOR<Order_ItemUpdateInput, Order_ItemUncheckedUpdateInput>
    /**
     * Choose, which Order_Item to update.
     */
    where: Order_ItemWhereUniqueInput
  }

  /**
   * Order_Item updateMany
   */
  export type Order_ItemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Order_Items.
     */
    data: XOR<Order_ItemUpdateManyMutationInput, Order_ItemUncheckedUpdateManyInput>
    /**
     * Filter which Order_Items to update
     */
    where?: Order_ItemWhereInput
    /**
     * Limit how many Order_Items to update.
     */
    limit?: number
  }

  /**
   * Order_Item upsert
   */
  export type Order_ItemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order_Item
     */
    select?: Order_ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order_Item
     */
    omit?: Order_ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Order_ItemInclude<ExtArgs> | null
    /**
     * The filter to search for the Order_Item to update in case it exists.
     */
    where: Order_ItemWhereUniqueInput
    /**
     * In case the Order_Item found by the `where` argument doesn't exist, create a new Order_Item with this data.
     */
    create: XOR<Order_ItemCreateInput, Order_ItemUncheckedCreateInput>
    /**
     * In case the Order_Item was found with the provided `where` argument, update it with this data.
     */
    update: XOR<Order_ItemUpdateInput, Order_ItemUncheckedUpdateInput>
  }

  /**
   * Order_Item delete
   */
  export type Order_ItemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order_Item
     */
    select?: Order_ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order_Item
     */
    omit?: Order_ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Order_ItemInclude<ExtArgs> | null
    /**
     * Filter which Order_Item to delete.
     */
    where: Order_ItemWhereUniqueInput
  }

  /**
   * Order_Item deleteMany
   */
  export type Order_ItemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Order_Items to delete
     */
    where?: Order_ItemWhereInput
    /**
     * Limit how many Order_Items to delete.
     */
    limit?: number
  }

  /**
   * Order_Item without action
   */
  export type Order_ItemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order_Item
     */
    select?: Order_ItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order_Item
     */
    omit?: Order_ItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Order_ItemInclude<ExtArgs> | null
  }


  /**
   * Model Shipment
   */

  export type AggregateShipment = {
    _count: ShipmentCountAggregateOutputType | null
    _avg: ShipmentAvgAggregateOutputType | null
    _sum: ShipmentSumAggregateOutputType | null
    _min: ShipmentMinAggregateOutputType | null
    _max: ShipmentMaxAggregateOutputType | null
  }

  export type ShipmentAvgAggregateOutputType = {
    Shipment_ID: number | null
    Order_ID: number | null
  }

  export type ShipmentSumAggregateOutputType = {
    Shipment_ID: number | null
    Order_ID: number | null
  }

  export type ShipmentMinAggregateOutputType = {
    Shipment_ID: number | null
    Order_ID: number | null
    Shipment_Date: Date | null
    Carrier: string | null
    Vehicle_Number: string | null
  }

  export type ShipmentMaxAggregateOutputType = {
    Shipment_ID: number | null
    Order_ID: number | null
    Shipment_Date: Date | null
    Carrier: string | null
    Vehicle_Number: string | null
  }

  export type ShipmentCountAggregateOutputType = {
    Shipment_ID: number
    Order_ID: number
    Shipment_Date: number
    Carrier: number
    Vehicle_Number: number
    _all: number
  }


  export type ShipmentAvgAggregateInputType = {
    Shipment_ID?: true
    Order_ID?: true
  }

  export type ShipmentSumAggregateInputType = {
    Shipment_ID?: true
    Order_ID?: true
  }

  export type ShipmentMinAggregateInputType = {
    Shipment_ID?: true
    Order_ID?: true
    Shipment_Date?: true
    Carrier?: true
    Vehicle_Number?: true
  }

  export type ShipmentMaxAggregateInputType = {
    Shipment_ID?: true
    Order_ID?: true
    Shipment_Date?: true
    Carrier?: true
    Vehicle_Number?: true
  }

  export type ShipmentCountAggregateInputType = {
    Shipment_ID?: true
    Order_ID?: true
    Shipment_Date?: true
    Carrier?: true
    Vehicle_Number?: true
    _all?: true
  }

  export type ShipmentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Shipment to aggregate.
     */
    where?: ShipmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Shipments to fetch.
     */
    orderBy?: ShipmentOrderByWithRelationInput | ShipmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ShipmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Shipments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Shipments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Shipments
    **/
    _count?: true | ShipmentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ShipmentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ShipmentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ShipmentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ShipmentMaxAggregateInputType
  }

  export type GetShipmentAggregateType<T extends ShipmentAggregateArgs> = {
        [P in keyof T & keyof AggregateShipment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateShipment[P]>
      : GetScalarType<T[P], AggregateShipment[P]>
  }




  export type ShipmentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShipmentWhereInput
    orderBy?: ShipmentOrderByWithAggregationInput | ShipmentOrderByWithAggregationInput[]
    by: ShipmentScalarFieldEnum[] | ShipmentScalarFieldEnum
    having?: ShipmentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ShipmentCountAggregateInputType | true
    _avg?: ShipmentAvgAggregateInputType
    _sum?: ShipmentSumAggregateInputType
    _min?: ShipmentMinAggregateInputType
    _max?: ShipmentMaxAggregateInputType
  }

  export type ShipmentGroupByOutputType = {
    Shipment_ID: number
    Order_ID: number
    Shipment_Date: Date
    Carrier: string | null
    Vehicle_Number: string | null
    _count: ShipmentCountAggregateOutputType | null
    _avg: ShipmentAvgAggregateOutputType | null
    _sum: ShipmentSumAggregateOutputType | null
    _min: ShipmentMinAggregateOutputType | null
    _max: ShipmentMaxAggregateOutputType | null
  }

  type GetShipmentGroupByPayload<T extends ShipmentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ShipmentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ShipmentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ShipmentGroupByOutputType[P]>
            : GetScalarType<T[P], ShipmentGroupByOutputType[P]>
        }
      >
    >


  export type ShipmentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    Shipment_ID?: boolean
    Order_ID?: boolean
    Shipment_Date?: boolean
    Carrier?: boolean
    Vehicle_Number?: boolean
    order?: boolean | Export_OrderDefaultArgs<ExtArgs>
    documents?: boolean | Shipment$documentsArgs<ExtArgs>
    _count?: boolean | ShipmentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["shipment"]>



  export type ShipmentSelectScalar = {
    Shipment_ID?: boolean
    Order_ID?: boolean
    Shipment_Date?: boolean
    Carrier?: boolean
    Vehicle_Number?: boolean
  }

  export type ShipmentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"Shipment_ID" | "Order_ID" | "Shipment_Date" | "Carrier" | "Vehicle_Number", ExtArgs["result"]["shipment"]>
  export type ShipmentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    order?: boolean | Export_OrderDefaultArgs<ExtArgs>
    documents?: boolean | Shipment$documentsArgs<ExtArgs>
    _count?: boolean | ShipmentCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $ShipmentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Shipment"
    objects: {
      order: Prisma.$Export_OrderPayload<ExtArgs>
      documents: Prisma.$Export_DocumentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      Shipment_ID: number
      Order_ID: number
      Shipment_Date: Date
      Carrier: string | null
      Vehicle_Number: string | null
    }, ExtArgs["result"]["shipment"]>
    composites: {}
  }

  type ShipmentGetPayload<S extends boolean | null | undefined | ShipmentDefaultArgs> = $Result.GetResult<Prisma.$ShipmentPayload, S>

  type ShipmentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ShipmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ShipmentCountAggregateInputType | true
    }

  export interface ShipmentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Shipment'], meta: { name: 'Shipment' } }
    /**
     * Find zero or one Shipment that matches the filter.
     * @param {ShipmentFindUniqueArgs} args - Arguments to find a Shipment
     * @example
     * // Get one Shipment
     * const shipment = await prisma.shipment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ShipmentFindUniqueArgs>(args: SelectSubset<T, ShipmentFindUniqueArgs<ExtArgs>>): Prisma__ShipmentClient<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Shipment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ShipmentFindUniqueOrThrowArgs} args - Arguments to find a Shipment
     * @example
     * // Get one Shipment
     * const shipment = await prisma.shipment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ShipmentFindUniqueOrThrowArgs>(args: SelectSubset<T, ShipmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ShipmentClient<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Shipment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentFindFirstArgs} args - Arguments to find a Shipment
     * @example
     * // Get one Shipment
     * const shipment = await prisma.shipment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ShipmentFindFirstArgs>(args?: SelectSubset<T, ShipmentFindFirstArgs<ExtArgs>>): Prisma__ShipmentClient<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Shipment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentFindFirstOrThrowArgs} args - Arguments to find a Shipment
     * @example
     * // Get one Shipment
     * const shipment = await prisma.shipment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ShipmentFindFirstOrThrowArgs>(args?: SelectSubset<T, ShipmentFindFirstOrThrowArgs<ExtArgs>>): Prisma__ShipmentClient<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Shipments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Shipments
     * const shipments = await prisma.shipment.findMany()
     * 
     * // Get first 10 Shipments
     * const shipments = await prisma.shipment.findMany({ take: 10 })
     * 
     * // Only select the `Shipment_ID`
     * const shipmentWithShipment_IDOnly = await prisma.shipment.findMany({ select: { Shipment_ID: true } })
     * 
     */
    findMany<T extends ShipmentFindManyArgs>(args?: SelectSubset<T, ShipmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Shipment.
     * @param {ShipmentCreateArgs} args - Arguments to create a Shipment.
     * @example
     * // Create one Shipment
     * const Shipment = await prisma.shipment.create({
     *   data: {
     *     // ... data to create a Shipment
     *   }
     * })
     * 
     */
    create<T extends ShipmentCreateArgs>(args: SelectSubset<T, ShipmentCreateArgs<ExtArgs>>): Prisma__ShipmentClient<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Shipments.
     * @param {ShipmentCreateManyArgs} args - Arguments to create many Shipments.
     * @example
     * // Create many Shipments
     * const shipment = await prisma.shipment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ShipmentCreateManyArgs>(args?: SelectSubset<T, ShipmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Shipment.
     * @param {ShipmentDeleteArgs} args - Arguments to delete one Shipment.
     * @example
     * // Delete one Shipment
     * const Shipment = await prisma.shipment.delete({
     *   where: {
     *     // ... filter to delete one Shipment
     *   }
     * })
     * 
     */
    delete<T extends ShipmentDeleteArgs>(args: SelectSubset<T, ShipmentDeleteArgs<ExtArgs>>): Prisma__ShipmentClient<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Shipment.
     * @param {ShipmentUpdateArgs} args - Arguments to update one Shipment.
     * @example
     * // Update one Shipment
     * const shipment = await prisma.shipment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ShipmentUpdateArgs>(args: SelectSubset<T, ShipmentUpdateArgs<ExtArgs>>): Prisma__ShipmentClient<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Shipments.
     * @param {ShipmentDeleteManyArgs} args - Arguments to filter Shipments to delete.
     * @example
     * // Delete a few Shipments
     * const { count } = await prisma.shipment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ShipmentDeleteManyArgs>(args?: SelectSubset<T, ShipmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Shipments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Shipments
     * const shipment = await prisma.shipment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ShipmentUpdateManyArgs>(args: SelectSubset<T, ShipmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Shipment.
     * @param {ShipmentUpsertArgs} args - Arguments to update or create a Shipment.
     * @example
     * // Update or create a Shipment
     * const shipment = await prisma.shipment.upsert({
     *   create: {
     *     // ... data to create a Shipment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Shipment we want to update
     *   }
     * })
     */
    upsert<T extends ShipmentUpsertArgs>(args: SelectSubset<T, ShipmentUpsertArgs<ExtArgs>>): Prisma__ShipmentClient<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Shipments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentCountArgs} args - Arguments to filter Shipments to count.
     * @example
     * // Count the number of Shipments
     * const count = await prisma.shipment.count({
     *   where: {
     *     // ... the filter for the Shipments we want to count
     *   }
     * })
    **/
    count<T extends ShipmentCountArgs>(
      args?: Subset<T, ShipmentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ShipmentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Shipment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ShipmentAggregateArgs>(args: Subset<T, ShipmentAggregateArgs>): Prisma.PrismaPromise<GetShipmentAggregateType<T>>

    /**
     * Group by Shipment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ShipmentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ShipmentGroupByArgs['orderBy'] }
        : { orderBy?: ShipmentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ShipmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetShipmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Shipment model
   */
  readonly fields: ShipmentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Shipment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ShipmentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    order<T extends Export_OrderDefaultArgs<ExtArgs> = {}>(args?: Subset<T, Export_OrderDefaultArgs<ExtArgs>>): Prisma__Export_OrderClient<$Result.GetResult<Prisma.$Export_OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    documents<T extends Shipment$documentsArgs<ExtArgs> = {}>(args?: Subset<T, Shipment$documentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Export_DocumentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Shipment model
   */
  interface ShipmentFieldRefs {
    readonly Shipment_ID: FieldRef<"Shipment", 'Int'>
    readonly Order_ID: FieldRef<"Shipment", 'Int'>
    readonly Shipment_Date: FieldRef<"Shipment", 'DateTime'>
    readonly Carrier: FieldRef<"Shipment", 'String'>
    readonly Vehicle_Number: FieldRef<"Shipment", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Shipment findUnique
   */
  export type ShipmentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
    /**
     * Filter, which Shipment to fetch.
     */
    where: ShipmentWhereUniqueInput
  }

  /**
   * Shipment findUniqueOrThrow
   */
  export type ShipmentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
    /**
     * Filter, which Shipment to fetch.
     */
    where: ShipmentWhereUniqueInput
  }

  /**
   * Shipment findFirst
   */
  export type ShipmentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
    /**
     * Filter, which Shipment to fetch.
     */
    where?: ShipmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Shipments to fetch.
     */
    orderBy?: ShipmentOrderByWithRelationInput | ShipmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Shipments.
     */
    cursor?: ShipmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Shipments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Shipments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Shipments.
     */
    distinct?: ShipmentScalarFieldEnum | ShipmentScalarFieldEnum[]
  }

  /**
   * Shipment findFirstOrThrow
   */
  export type ShipmentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
    /**
     * Filter, which Shipment to fetch.
     */
    where?: ShipmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Shipments to fetch.
     */
    orderBy?: ShipmentOrderByWithRelationInput | ShipmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Shipments.
     */
    cursor?: ShipmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Shipments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Shipments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Shipments.
     */
    distinct?: ShipmentScalarFieldEnum | ShipmentScalarFieldEnum[]
  }

  /**
   * Shipment findMany
   */
  export type ShipmentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
    /**
     * Filter, which Shipments to fetch.
     */
    where?: ShipmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Shipments to fetch.
     */
    orderBy?: ShipmentOrderByWithRelationInput | ShipmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Shipments.
     */
    cursor?: ShipmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Shipments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Shipments.
     */
    skip?: number
    distinct?: ShipmentScalarFieldEnum | ShipmentScalarFieldEnum[]
  }

  /**
   * Shipment create
   */
  export type ShipmentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
    /**
     * The data needed to create a Shipment.
     */
    data: XOR<ShipmentCreateInput, ShipmentUncheckedCreateInput>
  }

  /**
   * Shipment createMany
   */
  export type ShipmentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Shipments.
     */
    data: ShipmentCreateManyInput | ShipmentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Shipment update
   */
  export type ShipmentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
    /**
     * The data needed to update a Shipment.
     */
    data: XOR<ShipmentUpdateInput, ShipmentUncheckedUpdateInput>
    /**
     * Choose, which Shipment to update.
     */
    where: ShipmentWhereUniqueInput
  }

  /**
   * Shipment updateMany
   */
  export type ShipmentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Shipments.
     */
    data: XOR<ShipmentUpdateManyMutationInput, ShipmentUncheckedUpdateManyInput>
    /**
     * Filter which Shipments to update
     */
    where?: ShipmentWhereInput
    /**
     * Limit how many Shipments to update.
     */
    limit?: number
  }

  /**
   * Shipment upsert
   */
  export type ShipmentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
    /**
     * The filter to search for the Shipment to update in case it exists.
     */
    where: ShipmentWhereUniqueInput
    /**
     * In case the Shipment found by the `where` argument doesn't exist, create a new Shipment with this data.
     */
    create: XOR<ShipmentCreateInput, ShipmentUncheckedCreateInput>
    /**
     * In case the Shipment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ShipmentUpdateInput, ShipmentUncheckedUpdateInput>
  }

  /**
   * Shipment delete
   */
  export type ShipmentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
    /**
     * Filter which Shipment to delete.
     */
    where: ShipmentWhereUniqueInput
  }

  /**
   * Shipment deleteMany
   */
  export type ShipmentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Shipments to delete
     */
    where?: ShipmentWhereInput
    /**
     * Limit how many Shipments to delete.
     */
    limit?: number
  }

  /**
   * Shipment.documents
   */
  export type Shipment$documentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_Document
     */
    select?: Export_DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export_Document
     */
    omit?: Export_DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Export_DocumentInclude<ExtArgs> | null
    where?: Export_DocumentWhereInput
    orderBy?: Export_DocumentOrderByWithRelationInput | Export_DocumentOrderByWithRelationInput[]
    cursor?: Export_DocumentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Export_DocumentScalarFieldEnum | Export_DocumentScalarFieldEnum[]
  }

  /**
   * Shipment without action
   */
  export type ShipmentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Shipment
     */
    select?: ShipmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Shipment
     */
    omit?: ShipmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentInclude<ExtArgs> | null
  }


  /**
   * Model Export_Document
   */

  export type AggregateExport_Document = {
    _count: Export_DocumentCountAggregateOutputType | null
    _avg: Export_DocumentAvgAggregateOutputType | null
    _sum: Export_DocumentSumAggregateOutputType | null
    _min: Export_DocumentMinAggregateOutputType | null
    _max: Export_DocumentMaxAggregateOutputType | null
  }

  export type Export_DocumentAvgAggregateOutputType = {
    Document_ID: number | null
    Shipment_ID: number | null
  }

  export type Export_DocumentSumAggregateOutputType = {
    Document_ID: number | null
    Shipment_ID: number | null
  }

  export type Export_DocumentMinAggregateOutputType = {
    Document_ID: number | null
    Shipment_ID: number | null
    Document_Type: string | null
    File_Path: string | null
    Generated_Date: Date | null
  }

  export type Export_DocumentMaxAggregateOutputType = {
    Document_ID: number | null
    Shipment_ID: number | null
    Document_Type: string | null
    File_Path: string | null
    Generated_Date: Date | null
  }

  export type Export_DocumentCountAggregateOutputType = {
    Document_ID: number
    Shipment_ID: number
    Document_Type: number
    File_Path: number
    Generated_Date: number
    _all: number
  }


  export type Export_DocumentAvgAggregateInputType = {
    Document_ID?: true
    Shipment_ID?: true
  }

  export type Export_DocumentSumAggregateInputType = {
    Document_ID?: true
    Shipment_ID?: true
  }

  export type Export_DocumentMinAggregateInputType = {
    Document_ID?: true
    Shipment_ID?: true
    Document_Type?: true
    File_Path?: true
    Generated_Date?: true
  }

  export type Export_DocumentMaxAggregateInputType = {
    Document_ID?: true
    Shipment_ID?: true
    Document_Type?: true
    File_Path?: true
    Generated_Date?: true
  }

  export type Export_DocumentCountAggregateInputType = {
    Document_ID?: true
    Shipment_ID?: true
    Document_Type?: true
    File_Path?: true
    Generated_Date?: true
    _all?: true
  }

  export type Export_DocumentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Export_Document to aggregate.
     */
    where?: Export_DocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Export_Documents to fetch.
     */
    orderBy?: Export_DocumentOrderByWithRelationInput | Export_DocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: Export_DocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Export_Documents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Export_Documents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Export_Documents
    **/
    _count?: true | Export_DocumentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Export_DocumentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Export_DocumentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Export_DocumentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Export_DocumentMaxAggregateInputType
  }

  export type GetExport_DocumentAggregateType<T extends Export_DocumentAggregateArgs> = {
        [P in keyof T & keyof AggregateExport_Document]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateExport_Document[P]>
      : GetScalarType<T[P], AggregateExport_Document[P]>
  }




  export type Export_DocumentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: Export_DocumentWhereInput
    orderBy?: Export_DocumentOrderByWithAggregationInput | Export_DocumentOrderByWithAggregationInput[]
    by: Export_DocumentScalarFieldEnum[] | Export_DocumentScalarFieldEnum
    having?: Export_DocumentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Export_DocumentCountAggregateInputType | true
    _avg?: Export_DocumentAvgAggregateInputType
    _sum?: Export_DocumentSumAggregateInputType
    _min?: Export_DocumentMinAggregateInputType
    _max?: Export_DocumentMaxAggregateInputType
  }

  export type Export_DocumentGroupByOutputType = {
    Document_ID: number
    Shipment_ID: number
    Document_Type: string
    File_Path: string | null
    Generated_Date: Date
    _count: Export_DocumentCountAggregateOutputType | null
    _avg: Export_DocumentAvgAggregateOutputType | null
    _sum: Export_DocumentSumAggregateOutputType | null
    _min: Export_DocumentMinAggregateOutputType | null
    _max: Export_DocumentMaxAggregateOutputType | null
  }

  type GetExport_DocumentGroupByPayload<T extends Export_DocumentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Export_DocumentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Export_DocumentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Export_DocumentGroupByOutputType[P]>
            : GetScalarType<T[P], Export_DocumentGroupByOutputType[P]>
        }
      >
    >


  export type Export_DocumentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    Document_ID?: boolean
    Shipment_ID?: boolean
    Document_Type?: boolean
    File_Path?: boolean
    Generated_Date?: boolean
    shipment?: boolean | ShipmentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["export_Document"]>



  export type Export_DocumentSelectScalar = {
    Document_ID?: boolean
    Shipment_ID?: boolean
    Document_Type?: boolean
    File_Path?: boolean
    Generated_Date?: boolean
  }

  export type Export_DocumentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"Document_ID" | "Shipment_ID" | "Document_Type" | "File_Path" | "Generated_Date", ExtArgs["result"]["export_Document"]>
  export type Export_DocumentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    shipment?: boolean | ShipmentDefaultArgs<ExtArgs>
  }

  export type $Export_DocumentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Export_Document"
    objects: {
      shipment: Prisma.$ShipmentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      Document_ID: number
      Shipment_ID: number
      Document_Type: string
      File_Path: string | null
      Generated_Date: Date
    }, ExtArgs["result"]["export_Document"]>
    composites: {}
  }

  type Export_DocumentGetPayload<S extends boolean | null | undefined | Export_DocumentDefaultArgs> = $Result.GetResult<Prisma.$Export_DocumentPayload, S>

  type Export_DocumentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<Export_DocumentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Export_DocumentCountAggregateInputType | true
    }

  export interface Export_DocumentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Export_Document'], meta: { name: 'Export_Document' } }
    /**
     * Find zero or one Export_Document that matches the filter.
     * @param {Export_DocumentFindUniqueArgs} args - Arguments to find a Export_Document
     * @example
     * // Get one Export_Document
     * const export_Document = await prisma.export_Document.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends Export_DocumentFindUniqueArgs>(args: SelectSubset<T, Export_DocumentFindUniqueArgs<ExtArgs>>): Prisma__Export_DocumentClient<$Result.GetResult<Prisma.$Export_DocumentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Export_Document that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {Export_DocumentFindUniqueOrThrowArgs} args - Arguments to find a Export_Document
     * @example
     * // Get one Export_Document
     * const export_Document = await prisma.export_Document.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends Export_DocumentFindUniqueOrThrowArgs>(args: SelectSubset<T, Export_DocumentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__Export_DocumentClient<$Result.GetResult<Prisma.$Export_DocumentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Export_Document that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Export_DocumentFindFirstArgs} args - Arguments to find a Export_Document
     * @example
     * // Get one Export_Document
     * const export_Document = await prisma.export_Document.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends Export_DocumentFindFirstArgs>(args?: SelectSubset<T, Export_DocumentFindFirstArgs<ExtArgs>>): Prisma__Export_DocumentClient<$Result.GetResult<Prisma.$Export_DocumentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Export_Document that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Export_DocumentFindFirstOrThrowArgs} args - Arguments to find a Export_Document
     * @example
     * // Get one Export_Document
     * const export_Document = await prisma.export_Document.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends Export_DocumentFindFirstOrThrowArgs>(args?: SelectSubset<T, Export_DocumentFindFirstOrThrowArgs<ExtArgs>>): Prisma__Export_DocumentClient<$Result.GetResult<Prisma.$Export_DocumentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Export_Documents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Export_DocumentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Export_Documents
     * const export_Documents = await prisma.export_Document.findMany()
     * 
     * // Get first 10 Export_Documents
     * const export_Documents = await prisma.export_Document.findMany({ take: 10 })
     * 
     * // Only select the `Document_ID`
     * const export_DocumentWithDocument_IDOnly = await prisma.export_Document.findMany({ select: { Document_ID: true } })
     * 
     */
    findMany<T extends Export_DocumentFindManyArgs>(args?: SelectSubset<T, Export_DocumentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$Export_DocumentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Export_Document.
     * @param {Export_DocumentCreateArgs} args - Arguments to create a Export_Document.
     * @example
     * // Create one Export_Document
     * const Export_Document = await prisma.export_Document.create({
     *   data: {
     *     // ... data to create a Export_Document
     *   }
     * })
     * 
     */
    create<T extends Export_DocumentCreateArgs>(args: SelectSubset<T, Export_DocumentCreateArgs<ExtArgs>>): Prisma__Export_DocumentClient<$Result.GetResult<Prisma.$Export_DocumentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Export_Documents.
     * @param {Export_DocumentCreateManyArgs} args - Arguments to create many Export_Documents.
     * @example
     * // Create many Export_Documents
     * const export_Document = await prisma.export_Document.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends Export_DocumentCreateManyArgs>(args?: SelectSubset<T, Export_DocumentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Export_Document.
     * @param {Export_DocumentDeleteArgs} args - Arguments to delete one Export_Document.
     * @example
     * // Delete one Export_Document
     * const Export_Document = await prisma.export_Document.delete({
     *   where: {
     *     // ... filter to delete one Export_Document
     *   }
     * })
     * 
     */
    delete<T extends Export_DocumentDeleteArgs>(args: SelectSubset<T, Export_DocumentDeleteArgs<ExtArgs>>): Prisma__Export_DocumentClient<$Result.GetResult<Prisma.$Export_DocumentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Export_Document.
     * @param {Export_DocumentUpdateArgs} args - Arguments to update one Export_Document.
     * @example
     * // Update one Export_Document
     * const export_Document = await prisma.export_Document.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends Export_DocumentUpdateArgs>(args: SelectSubset<T, Export_DocumentUpdateArgs<ExtArgs>>): Prisma__Export_DocumentClient<$Result.GetResult<Prisma.$Export_DocumentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Export_Documents.
     * @param {Export_DocumentDeleteManyArgs} args - Arguments to filter Export_Documents to delete.
     * @example
     * // Delete a few Export_Documents
     * const { count } = await prisma.export_Document.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends Export_DocumentDeleteManyArgs>(args?: SelectSubset<T, Export_DocumentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Export_Documents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Export_DocumentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Export_Documents
     * const export_Document = await prisma.export_Document.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends Export_DocumentUpdateManyArgs>(args: SelectSubset<T, Export_DocumentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Export_Document.
     * @param {Export_DocumentUpsertArgs} args - Arguments to update or create a Export_Document.
     * @example
     * // Update or create a Export_Document
     * const export_Document = await prisma.export_Document.upsert({
     *   create: {
     *     // ... data to create a Export_Document
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Export_Document we want to update
     *   }
     * })
     */
    upsert<T extends Export_DocumentUpsertArgs>(args: SelectSubset<T, Export_DocumentUpsertArgs<ExtArgs>>): Prisma__Export_DocumentClient<$Result.GetResult<Prisma.$Export_DocumentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Export_Documents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Export_DocumentCountArgs} args - Arguments to filter Export_Documents to count.
     * @example
     * // Count the number of Export_Documents
     * const count = await prisma.export_Document.count({
     *   where: {
     *     // ... the filter for the Export_Documents we want to count
     *   }
     * })
    **/
    count<T extends Export_DocumentCountArgs>(
      args?: Subset<T, Export_DocumentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Export_DocumentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Export_Document.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Export_DocumentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Export_DocumentAggregateArgs>(args: Subset<T, Export_DocumentAggregateArgs>): Prisma.PrismaPromise<GetExport_DocumentAggregateType<T>>

    /**
     * Group by Export_Document.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Export_DocumentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends Export_DocumentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: Export_DocumentGroupByArgs['orderBy'] }
        : { orderBy?: Export_DocumentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, Export_DocumentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExport_DocumentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Export_Document model
   */
  readonly fields: Export_DocumentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Export_Document.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__Export_DocumentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    shipment<T extends ShipmentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ShipmentDefaultArgs<ExtArgs>>): Prisma__ShipmentClient<$Result.GetResult<Prisma.$ShipmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Export_Document model
   */
  interface Export_DocumentFieldRefs {
    readonly Document_ID: FieldRef<"Export_Document", 'Int'>
    readonly Shipment_ID: FieldRef<"Export_Document", 'Int'>
    readonly Document_Type: FieldRef<"Export_Document", 'String'>
    readonly File_Path: FieldRef<"Export_Document", 'String'>
    readonly Generated_Date: FieldRef<"Export_Document", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Export_Document findUnique
   */
  export type Export_DocumentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_Document
     */
    select?: Export_DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export_Document
     */
    omit?: Export_DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Export_DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Export_Document to fetch.
     */
    where: Export_DocumentWhereUniqueInput
  }

  /**
   * Export_Document findUniqueOrThrow
   */
  export type Export_DocumentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_Document
     */
    select?: Export_DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export_Document
     */
    omit?: Export_DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Export_DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Export_Document to fetch.
     */
    where: Export_DocumentWhereUniqueInput
  }

  /**
   * Export_Document findFirst
   */
  export type Export_DocumentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_Document
     */
    select?: Export_DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export_Document
     */
    omit?: Export_DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Export_DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Export_Document to fetch.
     */
    where?: Export_DocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Export_Documents to fetch.
     */
    orderBy?: Export_DocumentOrderByWithRelationInput | Export_DocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Export_Documents.
     */
    cursor?: Export_DocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Export_Documents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Export_Documents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Export_Documents.
     */
    distinct?: Export_DocumentScalarFieldEnum | Export_DocumentScalarFieldEnum[]
  }

  /**
   * Export_Document findFirstOrThrow
   */
  export type Export_DocumentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_Document
     */
    select?: Export_DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export_Document
     */
    omit?: Export_DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Export_DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Export_Document to fetch.
     */
    where?: Export_DocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Export_Documents to fetch.
     */
    orderBy?: Export_DocumentOrderByWithRelationInput | Export_DocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Export_Documents.
     */
    cursor?: Export_DocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Export_Documents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Export_Documents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Export_Documents.
     */
    distinct?: Export_DocumentScalarFieldEnum | Export_DocumentScalarFieldEnum[]
  }

  /**
   * Export_Document findMany
   */
  export type Export_DocumentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_Document
     */
    select?: Export_DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export_Document
     */
    omit?: Export_DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Export_DocumentInclude<ExtArgs> | null
    /**
     * Filter, which Export_Documents to fetch.
     */
    where?: Export_DocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Export_Documents to fetch.
     */
    orderBy?: Export_DocumentOrderByWithRelationInput | Export_DocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Export_Documents.
     */
    cursor?: Export_DocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Export_Documents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Export_Documents.
     */
    skip?: number
    distinct?: Export_DocumentScalarFieldEnum | Export_DocumentScalarFieldEnum[]
  }

  /**
   * Export_Document create
   */
  export type Export_DocumentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_Document
     */
    select?: Export_DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export_Document
     */
    omit?: Export_DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Export_DocumentInclude<ExtArgs> | null
    /**
     * The data needed to create a Export_Document.
     */
    data: XOR<Export_DocumentCreateInput, Export_DocumentUncheckedCreateInput>
  }

  /**
   * Export_Document createMany
   */
  export type Export_DocumentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Export_Documents.
     */
    data: Export_DocumentCreateManyInput | Export_DocumentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Export_Document update
   */
  export type Export_DocumentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_Document
     */
    select?: Export_DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export_Document
     */
    omit?: Export_DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Export_DocumentInclude<ExtArgs> | null
    /**
     * The data needed to update a Export_Document.
     */
    data: XOR<Export_DocumentUpdateInput, Export_DocumentUncheckedUpdateInput>
    /**
     * Choose, which Export_Document to update.
     */
    where: Export_DocumentWhereUniqueInput
  }

  /**
   * Export_Document updateMany
   */
  export type Export_DocumentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Export_Documents.
     */
    data: XOR<Export_DocumentUpdateManyMutationInput, Export_DocumentUncheckedUpdateManyInput>
    /**
     * Filter which Export_Documents to update
     */
    where?: Export_DocumentWhereInput
    /**
     * Limit how many Export_Documents to update.
     */
    limit?: number
  }

  /**
   * Export_Document upsert
   */
  export type Export_DocumentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_Document
     */
    select?: Export_DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export_Document
     */
    omit?: Export_DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Export_DocumentInclude<ExtArgs> | null
    /**
     * The filter to search for the Export_Document to update in case it exists.
     */
    where: Export_DocumentWhereUniqueInput
    /**
     * In case the Export_Document found by the `where` argument doesn't exist, create a new Export_Document with this data.
     */
    create: XOR<Export_DocumentCreateInput, Export_DocumentUncheckedCreateInput>
    /**
     * In case the Export_Document was found with the provided `where` argument, update it with this data.
     */
    update: XOR<Export_DocumentUpdateInput, Export_DocumentUncheckedUpdateInput>
  }

  /**
   * Export_Document delete
   */
  export type Export_DocumentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_Document
     */
    select?: Export_DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export_Document
     */
    omit?: Export_DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Export_DocumentInclude<ExtArgs> | null
    /**
     * Filter which Export_Document to delete.
     */
    where: Export_DocumentWhereUniqueInput
  }

  /**
   * Export_Document deleteMany
   */
  export type Export_DocumentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Export_Documents to delete
     */
    where?: Export_DocumentWhereInput
    /**
     * Limit how many Export_Documents to delete.
     */
    limit?: number
  }

  /**
   * Export_Document without action
   */
  export type Export_DocumentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Export_Document
     */
    select?: Export_DocumentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Export_Document
     */
    omit?: Export_DocumentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Export_DocumentInclude<ExtArgs> | null
  }


  /**
   * Model Role
   */

  export type AggregateRole = {
    _count: RoleCountAggregateOutputType | null
    _avg: RoleAvgAggregateOutputType | null
    _sum: RoleSumAggregateOutputType | null
    _min: RoleMinAggregateOutputType | null
    _max: RoleMaxAggregateOutputType | null
  }

  export type RoleAvgAggregateOutputType = {
    Role_ID: number | null
  }

  export type RoleSumAggregateOutputType = {
    Role_ID: number | null
  }

  export type RoleMinAggregateOutputType = {
    Role_ID: number | null
    Role_Name: string | null
    Permissions: string | null
    Created_At: Date | null
  }

  export type RoleMaxAggregateOutputType = {
    Role_ID: number | null
    Role_Name: string | null
    Permissions: string | null
    Created_At: Date | null
  }

  export type RoleCountAggregateOutputType = {
    Role_ID: number
    Role_Name: number
    Permissions: number
    Created_At: number
    _all: number
  }


  export type RoleAvgAggregateInputType = {
    Role_ID?: true
  }

  export type RoleSumAggregateInputType = {
    Role_ID?: true
  }

  export type RoleMinAggregateInputType = {
    Role_ID?: true
    Role_Name?: true
    Permissions?: true
    Created_At?: true
  }

  export type RoleMaxAggregateInputType = {
    Role_ID?: true
    Role_Name?: true
    Permissions?: true
    Created_At?: true
  }

  export type RoleCountAggregateInputType = {
    Role_ID?: true
    Role_Name?: true
    Permissions?: true
    Created_At?: true
    _all?: true
  }

  export type RoleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Role to aggregate.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Roles
    **/
    _count?: true | RoleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RoleAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RoleSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RoleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RoleMaxAggregateInputType
  }

  export type GetRoleAggregateType<T extends RoleAggregateArgs> = {
        [P in keyof T & keyof AggregateRole]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRole[P]>
      : GetScalarType<T[P], AggregateRole[P]>
  }




  export type RoleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RoleWhereInput
    orderBy?: RoleOrderByWithAggregationInput | RoleOrderByWithAggregationInput[]
    by: RoleScalarFieldEnum[] | RoleScalarFieldEnum
    having?: RoleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RoleCountAggregateInputType | true
    _avg?: RoleAvgAggregateInputType
    _sum?: RoleSumAggregateInputType
    _min?: RoleMinAggregateInputType
    _max?: RoleMaxAggregateInputType
  }

  export type RoleGroupByOutputType = {
    Role_ID: number
    Role_Name: string
    Permissions: string | null
    Created_At: Date
    _count: RoleCountAggregateOutputType | null
    _avg: RoleAvgAggregateOutputType | null
    _sum: RoleSumAggregateOutputType | null
    _min: RoleMinAggregateOutputType | null
    _max: RoleMaxAggregateOutputType | null
  }

  type GetRoleGroupByPayload<T extends RoleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RoleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RoleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RoleGroupByOutputType[P]>
            : GetScalarType<T[P], RoleGroupByOutputType[P]>
        }
      >
    >


  export type RoleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    Role_ID?: boolean
    Role_Name?: boolean
    Permissions?: boolean
    Created_At?: boolean
    users?: boolean | Role$usersArgs<ExtArgs>
    _count?: boolean | RoleCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["role"]>



  export type RoleSelectScalar = {
    Role_ID?: boolean
    Role_Name?: boolean
    Permissions?: boolean
    Created_At?: boolean
  }

  export type RoleOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"Role_ID" | "Role_Name" | "Permissions" | "Created_At", ExtArgs["result"]["role"]>
  export type RoleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | Role$usersArgs<ExtArgs>
    _count?: boolean | RoleCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $RolePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Role"
    objects: {
      users: Prisma.$UserPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      Role_ID: number
      Role_Name: string
      Permissions: string | null
      Created_At: Date
    }, ExtArgs["result"]["role"]>
    composites: {}
  }

  type RoleGetPayload<S extends boolean | null | undefined | RoleDefaultArgs> = $Result.GetResult<Prisma.$RolePayload, S>

  type RoleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RoleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RoleCountAggregateInputType | true
    }

  export interface RoleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Role'], meta: { name: 'Role' } }
    /**
     * Find zero or one Role that matches the filter.
     * @param {RoleFindUniqueArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RoleFindUniqueArgs>(args: SelectSubset<T, RoleFindUniqueArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Role that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RoleFindUniqueOrThrowArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RoleFindUniqueOrThrowArgs>(args: SelectSubset<T, RoleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Role that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleFindFirstArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RoleFindFirstArgs>(args?: SelectSubset<T, RoleFindFirstArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Role that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleFindFirstOrThrowArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RoleFindFirstOrThrowArgs>(args?: SelectSubset<T, RoleFindFirstOrThrowArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Roles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Roles
     * const roles = await prisma.role.findMany()
     * 
     * // Get first 10 Roles
     * const roles = await prisma.role.findMany({ take: 10 })
     * 
     * // Only select the `Role_ID`
     * const roleWithRole_IDOnly = await prisma.role.findMany({ select: { Role_ID: true } })
     * 
     */
    findMany<T extends RoleFindManyArgs>(args?: SelectSubset<T, RoleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Role.
     * @param {RoleCreateArgs} args - Arguments to create a Role.
     * @example
     * // Create one Role
     * const Role = await prisma.role.create({
     *   data: {
     *     // ... data to create a Role
     *   }
     * })
     * 
     */
    create<T extends RoleCreateArgs>(args: SelectSubset<T, RoleCreateArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Roles.
     * @param {RoleCreateManyArgs} args - Arguments to create many Roles.
     * @example
     * // Create many Roles
     * const role = await prisma.role.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RoleCreateManyArgs>(args?: SelectSubset<T, RoleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Role.
     * @param {RoleDeleteArgs} args - Arguments to delete one Role.
     * @example
     * // Delete one Role
     * const Role = await prisma.role.delete({
     *   where: {
     *     // ... filter to delete one Role
     *   }
     * })
     * 
     */
    delete<T extends RoleDeleteArgs>(args: SelectSubset<T, RoleDeleteArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Role.
     * @param {RoleUpdateArgs} args - Arguments to update one Role.
     * @example
     * // Update one Role
     * const role = await prisma.role.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RoleUpdateArgs>(args: SelectSubset<T, RoleUpdateArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Roles.
     * @param {RoleDeleteManyArgs} args - Arguments to filter Roles to delete.
     * @example
     * // Delete a few Roles
     * const { count } = await prisma.role.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RoleDeleteManyArgs>(args?: SelectSubset<T, RoleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Roles
     * const role = await prisma.role.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RoleUpdateManyArgs>(args: SelectSubset<T, RoleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Role.
     * @param {RoleUpsertArgs} args - Arguments to update or create a Role.
     * @example
     * // Update or create a Role
     * const role = await prisma.role.upsert({
     *   create: {
     *     // ... data to create a Role
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Role we want to update
     *   }
     * })
     */
    upsert<T extends RoleUpsertArgs>(args: SelectSubset<T, RoleUpsertArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleCountArgs} args - Arguments to filter Roles to count.
     * @example
     * // Count the number of Roles
     * const count = await prisma.role.count({
     *   where: {
     *     // ... the filter for the Roles we want to count
     *   }
     * })
    **/
    count<T extends RoleCountArgs>(
      args?: Subset<T, RoleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RoleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Role.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RoleAggregateArgs>(args: Subset<T, RoleAggregateArgs>): Prisma.PrismaPromise<GetRoleAggregateType<T>>

    /**
     * Group by Role.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RoleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RoleGroupByArgs['orderBy'] }
        : { orderBy?: RoleGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RoleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRoleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Role model
   */
  readonly fields: RoleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Role.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RoleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends Role$usersArgs<ExtArgs> = {}>(args?: Subset<T, Role$usersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Role model
   */
  interface RoleFieldRefs {
    readonly Role_ID: FieldRef<"Role", 'Int'>
    readonly Role_Name: FieldRef<"Role", 'String'>
    readonly Permissions: FieldRef<"Role", 'String'>
    readonly Created_At: FieldRef<"Role", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Role findUnique
   */
  export type RoleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role findUniqueOrThrow
   */
  export type RoleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role findFirst
   */
  export type RoleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Roles.
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Roles.
     */
    distinct?: RoleScalarFieldEnum | RoleScalarFieldEnum[]
  }

  /**
   * Role findFirstOrThrow
   */
  export type RoleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Roles.
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Roles.
     */
    distinct?: RoleScalarFieldEnum | RoleScalarFieldEnum[]
  }

  /**
   * Role findMany
   */
  export type RoleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Roles to fetch.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Roles.
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    distinct?: RoleScalarFieldEnum | RoleScalarFieldEnum[]
  }

  /**
   * Role create
   */
  export type RoleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * The data needed to create a Role.
     */
    data: XOR<RoleCreateInput, RoleUncheckedCreateInput>
  }

  /**
   * Role createMany
   */
  export type RoleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Roles.
     */
    data: RoleCreateManyInput | RoleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Role update
   */
  export type RoleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * The data needed to update a Role.
     */
    data: XOR<RoleUpdateInput, RoleUncheckedUpdateInput>
    /**
     * Choose, which Role to update.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role updateMany
   */
  export type RoleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Roles.
     */
    data: XOR<RoleUpdateManyMutationInput, RoleUncheckedUpdateManyInput>
    /**
     * Filter which Roles to update
     */
    where?: RoleWhereInput
    /**
     * Limit how many Roles to update.
     */
    limit?: number
  }

  /**
   * Role upsert
   */
  export type RoleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * The filter to search for the Role to update in case it exists.
     */
    where: RoleWhereUniqueInput
    /**
     * In case the Role found by the `where` argument doesn't exist, create a new Role with this data.
     */
    create: XOR<RoleCreateInput, RoleUncheckedCreateInput>
    /**
     * In case the Role was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RoleUpdateInput, RoleUncheckedUpdateInput>
  }

  /**
   * Role delete
   */
  export type RoleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter which Role to delete.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role deleteMany
   */
  export type RoleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Roles to delete
     */
    where?: RoleWhereInput
    /**
     * Limit how many Roles to delete.
     */
    limit?: number
  }

  /**
   * Role.users
   */
  export type Role$usersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * Role without action
   */
  export type RoleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
  }


  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    User_ID: number | null
    Role_ID: number | null
  }

  export type UserSumAggregateOutputType = {
    User_ID: number | null
    Role_ID: number | null
  }

  export type UserMinAggregateOutputType = {
    User_ID: number | null
    Full_Name: string | null
    Role_ID: number | null
    Email: string | null
    Password_Hash: string | null
  }

  export type UserMaxAggregateOutputType = {
    User_ID: number | null
    Full_Name: string | null
    Role_ID: number | null
    Email: string | null
    Password_Hash: string | null
  }

  export type UserCountAggregateOutputType = {
    User_ID: number
    Full_Name: number
    Role_ID: number
    Email: number
    Password_Hash: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    User_ID?: true
    Role_ID?: true
  }

  export type UserSumAggregateInputType = {
    User_ID?: true
    Role_ID?: true
  }

  export type UserMinAggregateInputType = {
    User_ID?: true
    Full_Name?: true
    Role_ID?: true
    Email?: true
    Password_Hash?: true
  }

  export type UserMaxAggregateInputType = {
    User_ID?: true
    Full_Name?: true
    Role_ID?: true
    Email?: true
    Password_Hash?: true
  }

  export type UserCountAggregateInputType = {
    User_ID?: true
    Full_Name?: true
    Role_ID?: true
    Email?: true
    Password_Hash?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    User_ID: number
    Full_Name: string
    Role_ID: number
    Email: string
    Password_Hash: string
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    User_ID?: boolean
    Full_Name?: boolean
    Role_ID?: boolean
    Email?: boolean
    Password_Hash?: boolean
    role?: boolean | RoleDefaultArgs<ExtArgs>
    qc_inspections?: boolean | User$qc_inspectionsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>



  export type UserSelectScalar = {
    User_ID?: boolean
    Full_Name?: boolean
    Role_ID?: boolean
    Email?: boolean
    Password_Hash?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"User_ID" | "Full_Name" | "Role_ID" | "Email" | "Password_Hash", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    role?: boolean | RoleDefaultArgs<ExtArgs>
    qc_inspections?: boolean | User$qc_inspectionsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      role: Prisma.$RolePayload<ExtArgs>
      qc_inspections: Prisma.$QC_InspectionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      User_ID: number
      Full_Name: string
      Role_ID: number
      Email: string
      Password_Hash: string
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `User_ID`
     * const userWithUser_IDOnly = await prisma.user.findMany({ select: { User_ID: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    role<T extends RoleDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RoleDefaultArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    qc_inspections<T extends User$qc_inspectionsArgs<ExtArgs> = {}>(args?: Subset<T, User$qc_inspectionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$QC_InspectionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly User_ID: FieldRef<"User", 'Int'>
    readonly Full_Name: FieldRef<"User", 'String'>
    readonly Role_ID: FieldRef<"User", 'Int'>
    readonly Email: FieldRef<"User", 'String'>
    readonly Password_Hash: FieldRef<"User", 'String'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.qc_inspections
   */
  export type User$qc_inspectionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QC_Inspection
     */
    select?: QC_InspectionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QC_Inspection
     */
    omit?: QC_InspectionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QC_InspectionInclude<ExtArgs> | null
    where?: QC_InspectionWhereInput
    orderBy?: QC_InspectionOrderByWithRelationInput | QC_InspectionOrderByWithRelationInput[]
    cursor?: QC_InspectionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: QC_InspectionScalarFieldEnum | QC_InspectionScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const SupplierScalarFieldEnum: {
    Supplier_ID: 'Supplier_ID',
    Supplier_Name: 'Supplier_Name',
    Address: 'Address',
    Phone: 'Phone',
    Status: 'Status'
  };

  export type SupplierScalarFieldEnum = (typeof SupplierScalarFieldEnum)[keyof typeof SupplierScalarFieldEnum]


  export const ProductScalarFieldEnum: {
    Product_ID: 'Product_ID',
    Species: 'Species',
    Category: 'Category',
    Description: 'Description'
  };

  export type ProductScalarFieldEnum = (typeof ProductScalarFieldEnum)[keyof typeof ProductScalarFieldEnum]


  export const BatchScalarFieldEnum: {
    Batch_ID: 'Batch_ID',
    Supplier_ID: 'Supplier_ID',
    Product_ID: 'Product_ID',
    Date_Received: 'Date_Received',
    Weight: 'Weight',
    Status: 'Status'
  };

  export type BatchScalarFieldEnum = (typeof BatchScalarFieldEnum)[keyof typeof BatchScalarFieldEnum]


  export const QC_InspectionScalarFieldEnum: {
    QC_ID: 'QC_ID',
    Batch_ID: 'Batch_ID',
    Inspector_ID: 'Inspector_ID',
    Moisture: 'Moisture',
    Temperature: 'Temperature',
    Grade: 'Grade',
    Result: 'Result',
    Inspection_Date: 'Inspection_Date'
  };

  export type QC_InspectionScalarFieldEnum = (typeof QC_InspectionScalarFieldEnum)[keyof typeof QC_InspectionScalarFieldEnum]


  export const InventoryScalarFieldEnum: {
    Batch_ID: 'Batch_ID',
    Available_Quantity: 'Available_Quantity',
    Location_ID: 'Location_ID'
  };

  export type InventoryScalarFieldEnum = (typeof InventoryScalarFieldEnum)[keyof typeof InventoryScalarFieldEnum]


  export const Storage_LocationScalarFieldEnum: {
    Location_ID: 'Location_ID',
    Location_Name: 'Location_Name',
    Capacity: 'Capacity'
  };

  export type Storage_LocationScalarFieldEnum = (typeof Storage_LocationScalarFieldEnum)[keyof typeof Storage_LocationScalarFieldEnum]


  export const CustomerScalarFieldEnum: {
    Customer_ID: 'Customer_ID',
    Customer_Name: 'Customer_Name',
    Country: 'Country',
    Contact_Info: 'Contact_Info'
  };

  export type CustomerScalarFieldEnum = (typeof CustomerScalarFieldEnum)[keyof typeof CustomerScalarFieldEnum]


  export const Export_OrderScalarFieldEnum: {
    Order_ID: 'Order_ID',
    Customer_ID: 'Customer_ID',
    Order_Date: 'Order_Date',
    Shipping_Date: 'Shipping_Date',
    Status: 'Status'
  };

  export type Export_OrderScalarFieldEnum = (typeof Export_OrderScalarFieldEnum)[keyof typeof Export_OrderScalarFieldEnum]


  export const Order_ItemScalarFieldEnum: {
    Order_ID: 'Order_ID',
    Product_ID: 'Product_ID',
    Quantity: 'Quantity',
    Price: 'Price'
  };

  export type Order_ItemScalarFieldEnum = (typeof Order_ItemScalarFieldEnum)[keyof typeof Order_ItemScalarFieldEnum]


  export const ShipmentScalarFieldEnum: {
    Shipment_ID: 'Shipment_ID',
    Order_ID: 'Order_ID',
    Shipment_Date: 'Shipment_Date',
    Carrier: 'Carrier',
    Vehicle_Number: 'Vehicle_Number'
  };

  export type ShipmentScalarFieldEnum = (typeof ShipmentScalarFieldEnum)[keyof typeof ShipmentScalarFieldEnum]


  export const Export_DocumentScalarFieldEnum: {
    Document_ID: 'Document_ID',
    Shipment_ID: 'Shipment_ID',
    Document_Type: 'Document_Type',
    File_Path: 'File_Path',
    Generated_Date: 'Generated_Date'
  };

  export type Export_DocumentScalarFieldEnum = (typeof Export_DocumentScalarFieldEnum)[keyof typeof Export_DocumentScalarFieldEnum]


  export const RoleScalarFieldEnum: {
    Role_ID: 'Role_ID',
    Role_Name: 'Role_Name',
    Permissions: 'Permissions',
    Created_At: 'Created_At'
  };

  export type RoleScalarFieldEnum = (typeof RoleScalarFieldEnum)[keyof typeof RoleScalarFieldEnum]


  export const UserScalarFieldEnum: {
    User_ID: 'User_ID',
    Full_Name: 'Full_Name',
    Role_ID: 'Role_ID',
    Email: 'Email',
    Password_Hash: 'Password_Hash'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const SupplierOrderByRelevanceFieldEnum: {
    Supplier_Name: 'Supplier_Name',
    Address: 'Address',
    Phone: 'Phone',
    Status: 'Status'
  };

  export type SupplierOrderByRelevanceFieldEnum = (typeof SupplierOrderByRelevanceFieldEnum)[keyof typeof SupplierOrderByRelevanceFieldEnum]


  export const ProductOrderByRelevanceFieldEnum: {
    Species: 'Species',
    Category: 'Category',
    Description: 'Description'
  };

  export type ProductOrderByRelevanceFieldEnum = (typeof ProductOrderByRelevanceFieldEnum)[keyof typeof ProductOrderByRelevanceFieldEnum]


  export const BatchOrderByRelevanceFieldEnum: {
    Status: 'Status'
  };

  export type BatchOrderByRelevanceFieldEnum = (typeof BatchOrderByRelevanceFieldEnum)[keyof typeof BatchOrderByRelevanceFieldEnum]


  export const QC_InspectionOrderByRelevanceFieldEnum: {
    Grade: 'Grade',
    Result: 'Result'
  };

  export type QC_InspectionOrderByRelevanceFieldEnum = (typeof QC_InspectionOrderByRelevanceFieldEnum)[keyof typeof QC_InspectionOrderByRelevanceFieldEnum]


  export const Storage_LocationOrderByRelevanceFieldEnum: {
    Location_Name: 'Location_Name'
  };

  export type Storage_LocationOrderByRelevanceFieldEnum = (typeof Storage_LocationOrderByRelevanceFieldEnum)[keyof typeof Storage_LocationOrderByRelevanceFieldEnum]


  export const CustomerOrderByRelevanceFieldEnum: {
    Customer_Name: 'Customer_Name',
    Country: 'Country',
    Contact_Info: 'Contact_Info'
  };

  export type CustomerOrderByRelevanceFieldEnum = (typeof CustomerOrderByRelevanceFieldEnum)[keyof typeof CustomerOrderByRelevanceFieldEnum]


  export const Export_OrderOrderByRelevanceFieldEnum: {
    Status: 'Status'
  };

  export type Export_OrderOrderByRelevanceFieldEnum = (typeof Export_OrderOrderByRelevanceFieldEnum)[keyof typeof Export_OrderOrderByRelevanceFieldEnum]


  export const ShipmentOrderByRelevanceFieldEnum: {
    Carrier: 'Carrier',
    Vehicle_Number: 'Vehicle_Number'
  };

  export type ShipmentOrderByRelevanceFieldEnum = (typeof ShipmentOrderByRelevanceFieldEnum)[keyof typeof ShipmentOrderByRelevanceFieldEnum]


  export const Export_DocumentOrderByRelevanceFieldEnum: {
    Document_Type: 'Document_Type',
    File_Path: 'File_Path'
  };

  export type Export_DocumentOrderByRelevanceFieldEnum = (typeof Export_DocumentOrderByRelevanceFieldEnum)[keyof typeof Export_DocumentOrderByRelevanceFieldEnum]


  export const RoleOrderByRelevanceFieldEnum: {
    Role_Name: 'Role_Name',
    Permissions: 'Permissions'
  };

  export type RoleOrderByRelevanceFieldEnum = (typeof RoleOrderByRelevanceFieldEnum)[keyof typeof RoleOrderByRelevanceFieldEnum]


  export const UserOrderByRelevanceFieldEnum: {
    Full_Name: 'Full_Name',
    Email: 'Email',
    Password_Hash: 'Password_Hash'
  };

  export type UserOrderByRelevanceFieldEnum = (typeof UserOrderByRelevanceFieldEnum)[keyof typeof UserOrderByRelevanceFieldEnum]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type SupplierWhereInput = {
    AND?: SupplierWhereInput | SupplierWhereInput[]
    OR?: SupplierWhereInput[]
    NOT?: SupplierWhereInput | SupplierWhereInput[]
    Supplier_ID?: IntFilter<"Supplier"> | number
    Supplier_Name?: StringFilter<"Supplier"> | string
    Address?: StringNullableFilter<"Supplier"> | string | null
    Phone?: StringNullableFilter<"Supplier"> | string | null
    Status?: StringFilter<"Supplier"> | string
    batches?: BatchListRelationFilter
  }

  export type SupplierOrderByWithRelationInput = {
    Supplier_ID?: SortOrder
    Supplier_Name?: SortOrder
    Address?: SortOrderInput | SortOrder
    Phone?: SortOrderInput | SortOrder
    Status?: SortOrder
    batches?: BatchOrderByRelationAggregateInput
    _relevance?: SupplierOrderByRelevanceInput
  }

  export type SupplierWhereUniqueInput = Prisma.AtLeast<{
    Supplier_ID?: number
    AND?: SupplierWhereInput | SupplierWhereInput[]
    OR?: SupplierWhereInput[]
    NOT?: SupplierWhereInput | SupplierWhereInput[]
    Supplier_Name?: StringFilter<"Supplier"> | string
    Address?: StringNullableFilter<"Supplier"> | string | null
    Phone?: StringNullableFilter<"Supplier"> | string | null
    Status?: StringFilter<"Supplier"> | string
    batches?: BatchListRelationFilter
  }, "Supplier_ID">

  export type SupplierOrderByWithAggregationInput = {
    Supplier_ID?: SortOrder
    Supplier_Name?: SortOrder
    Address?: SortOrderInput | SortOrder
    Phone?: SortOrderInput | SortOrder
    Status?: SortOrder
    _count?: SupplierCountOrderByAggregateInput
    _avg?: SupplierAvgOrderByAggregateInput
    _max?: SupplierMaxOrderByAggregateInput
    _min?: SupplierMinOrderByAggregateInput
    _sum?: SupplierSumOrderByAggregateInput
  }

  export type SupplierScalarWhereWithAggregatesInput = {
    AND?: SupplierScalarWhereWithAggregatesInput | SupplierScalarWhereWithAggregatesInput[]
    OR?: SupplierScalarWhereWithAggregatesInput[]
    NOT?: SupplierScalarWhereWithAggregatesInput | SupplierScalarWhereWithAggregatesInput[]
    Supplier_ID?: IntWithAggregatesFilter<"Supplier"> | number
    Supplier_Name?: StringWithAggregatesFilter<"Supplier"> | string
    Address?: StringNullableWithAggregatesFilter<"Supplier"> | string | null
    Phone?: StringNullableWithAggregatesFilter<"Supplier"> | string | null
    Status?: StringWithAggregatesFilter<"Supplier"> | string
  }

  export type ProductWhereInput = {
    AND?: ProductWhereInput | ProductWhereInput[]
    OR?: ProductWhereInput[]
    NOT?: ProductWhereInput | ProductWhereInput[]
    Product_ID?: IntFilter<"Product"> | number
    Species?: StringFilter<"Product"> | string
    Category?: StringNullableFilter<"Product"> | string | null
    Description?: StringNullableFilter<"Product"> | string | null
    batches?: BatchListRelationFilter
    order_items?: Order_ItemListRelationFilter
  }

  export type ProductOrderByWithRelationInput = {
    Product_ID?: SortOrder
    Species?: SortOrder
    Category?: SortOrderInput | SortOrder
    Description?: SortOrderInput | SortOrder
    batches?: BatchOrderByRelationAggregateInput
    order_items?: Order_ItemOrderByRelationAggregateInput
    _relevance?: ProductOrderByRelevanceInput
  }

  export type ProductWhereUniqueInput = Prisma.AtLeast<{
    Product_ID?: number
    AND?: ProductWhereInput | ProductWhereInput[]
    OR?: ProductWhereInput[]
    NOT?: ProductWhereInput | ProductWhereInput[]
    Species?: StringFilter<"Product"> | string
    Category?: StringNullableFilter<"Product"> | string | null
    Description?: StringNullableFilter<"Product"> | string | null
    batches?: BatchListRelationFilter
    order_items?: Order_ItemListRelationFilter
  }, "Product_ID">

  export type ProductOrderByWithAggregationInput = {
    Product_ID?: SortOrder
    Species?: SortOrder
    Category?: SortOrderInput | SortOrder
    Description?: SortOrderInput | SortOrder
    _count?: ProductCountOrderByAggregateInput
    _avg?: ProductAvgOrderByAggregateInput
    _max?: ProductMaxOrderByAggregateInput
    _min?: ProductMinOrderByAggregateInput
    _sum?: ProductSumOrderByAggregateInput
  }

  export type ProductScalarWhereWithAggregatesInput = {
    AND?: ProductScalarWhereWithAggregatesInput | ProductScalarWhereWithAggregatesInput[]
    OR?: ProductScalarWhereWithAggregatesInput[]
    NOT?: ProductScalarWhereWithAggregatesInput | ProductScalarWhereWithAggregatesInput[]
    Product_ID?: IntWithAggregatesFilter<"Product"> | number
    Species?: StringWithAggregatesFilter<"Product"> | string
    Category?: StringNullableWithAggregatesFilter<"Product"> | string | null
    Description?: StringNullableWithAggregatesFilter<"Product"> | string | null
  }

  export type BatchWhereInput = {
    AND?: BatchWhereInput | BatchWhereInput[]
    OR?: BatchWhereInput[]
    NOT?: BatchWhereInput | BatchWhereInput[]
    Batch_ID?: IntFilter<"Batch"> | number
    Supplier_ID?: IntFilter<"Batch"> | number
    Product_ID?: IntFilter<"Batch"> | number
    Date_Received?: DateTimeFilter<"Batch"> | Date | string
    Weight?: DecimalFilter<"Batch"> | Decimal | DecimalJsLike | number | string
    Status?: StringFilter<"Batch"> | string
    supplier?: XOR<SupplierScalarRelationFilter, SupplierWhereInput>
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
    qc_inspections?: QC_InspectionListRelationFilter
    inventory?: XOR<InventoryNullableScalarRelationFilter, InventoryWhereInput> | null
  }

  export type BatchOrderByWithRelationInput = {
    Batch_ID?: SortOrder
    Supplier_ID?: SortOrder
    Product_ID?: SortOrder
    Date_Received?: SortOrder
    Weight?: SortOrder
    Status?: SortOrder
    supplier?: SupplierOrderByWithRelationInput
    product?: ProductOrderByWithRelationInput
    qc_inspections?: QC_InspectionOrderByRelationAggregateInput
    inventory?: InventoryOrderByWithRelationInput
    _relevance?: BatchOrderByRelevanceInput
  }

  export type BatchWhereUniqueInput = Prisma.AtLeast<{
    Batch_ID?: number
    AND?: BatchWhereInput | BatchWhereInput[]
    OR?: BatchWhereInput[]
    NOT?: BatchWhereInput | BatchWhereInput[]
    Supplier_ID?: IntFilter<"Batch"> | number
    Product_ID?: IntFilter<"Batch"> | number
    Date_Received?: DateTimeFilter<"Batch"> | Date | string
    Weight?: DecimalFilter<"Batch"> | Decimal | DecimalJsLike | number | string
    Status?: StringFilter<"Batch"> | string
    supplier?: XOR<SupplierScalarRelationFilter, SupplierWhereInput>
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
    qc_inspections?: QC_InspectionListRelationFilter
    inventory?: XOR<InventoryNullableScalarRelationFilter, InventoryWhereInput> | null
  }, "Batch_ID">

  export type BatchOrderByWithAggregationInput = {
    Batch_ID?: SortOrder
    Supplier_ID?: SortOrder
    Product_ID?: SortOrder
    Date_Received?: SortOrder
    Weight?: SortOrder
    Status?: SortOrder
    _count?: BatchCountOrderByAggregateInput
    _avg?: BatchAvgOrderByAggregateInput
    _max?: BatchMaxOrderByAggregateInput
    _min?: BatchMinOrderByAggregateInput
    _sum?: BatchSumOrderByAggregateInput
  }

  export type BatchScalarWhereWithAggregatesInput = {
    AND?: BatchScalarWhereWithAggregatesInput | BatchScalarWhereWithAggregatesInput[]
    OR?: BatchScalarWhereWithAggregatesInput[]
    NOT?: BatchScalarWhereWithAggregatesInput | BatchScalarWhereWithAggregatesInput[]
    Batch_ID?: IntWithAggregatesFilter<"Batch"> | number
    Supplier_ID?: IntWithAggregatesFilter<"Batch"> | number
    Product_ID?: IntWithAggregatesFilter<"Batch"> | number
    Date_Received?: DateTimeWithAggregatesFilter<"Batch"> | Date | string
    Weight?: DecimalWithAggregatesFilter<"Batch"> | Decimal | DecimalJsLike | number | string
    Status?: StringWithAggregatesFilter<"Batch"> | string
  }

  export type QC_InspectionWhereInput = {
    AND?: QC_InspectionWhereInput | QC_InspectionWhereInput[]
    OR?: QC_InspectionWhereInput[]
    NOT?: QC_InspectionWhereInput | QC_InspectionWhereInput[]
    QC_ID?: IntFilter<"QC_Inspection"> | number
    Batch_ID?: IntFilter<"QC_Inspection"> | number
    Inspector_ID?: IntFilter<"QC_Inspection"> | number
    Moisture?: DecimalNullableFilter<"QC_Inspection"> | Decimal | DecimalJsLike | number | string | null
    Temperature?: DecimalNullableFilter<"QC_Inspection"> | Decimal | DecimalJsLike | number | string | null
    Grade?: StringNullableFilter<"QC_Inspection"> | string | null
    Result?: StringFilter<"QC_Inspection"> | string
    Inspection_Date?: DateTimeFilter<"QC_Inspection"> | Date | string
    batch?: XOR<BatchScalarRelationFilter, BatchWhereInput>
    inspector?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type QC_InspectionOrderByWithRelationInput = {
    QC_ID?: SortOrder
    Batch_ID?: SortOrder
    Inspector_ID?: SortOrder
    Moisture?: SortOrderInput | SortOrder
    Temperature?: SortOrderInput | SortOrder
    Grade?: SortOrderInput | SortOrder
    Result?: SortOrder
    Inspection_Date?: SortOrder
    batch?: BatchOrderByWithRelationInput
    inspector?: UserOrderByWithRelationInput
    _relevance?: QC_InspectionOrderByRelevanceInput
  }

  export type QC_InspectionWhereUniqueInput = Prisma.AtLeast<{
    QC_ID?: number
    AND?: QC_InspectionWhereInput | QC_InspectionWhereInput[]
    OR?: QC_InspectionWhereInput[]
    NOT?: QC_InspectionWhereInput | QC_InspectionWhereInput[]
    Batch_ID?: IntFilter<"QC_Inspection"> | number
    Inspector_ID?: IntFilter<"QC_Inspection"> | number
    Moisture?: DecimalNullableFilter<"QC_Inspection"> | Decimal | DecimalJsLike | number | string | null
    Temperature?: DecimalNullableFilter<"QC_Inspection"> | Decimal | DecimalJsLike | number | string | null
    Grade?: StringNullableFilter<"QC_Inspection"> | string | null
    Result?: StringFilter<"QC_Inspection"> | string
    Inspection_Date?: DateTimeFilter<"QC_Inspection"> | Date | string
    batch?: XOR<BatchScalarRelationFilter, BatchWhereInput>
    inspector?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "QC_ID">

  export type QC_InspectionOrderByWithAggregationInput = {
    QC_ID?: SortOrder
    Batch_ID?: SortOrder
    Inspector_ID?: SortOrder
    Moisture?: SortOrderInput | SortOrder
    Temperature?: SortOrderInput | SortOrder
    Grade?: SortOrderInput | SortOrder
    Result?: SortOrder
    Inspection_Date?: SortOrder
    _count?: QC_InspectionCountOrderByAggregateInput
    _avg?: QC_InspectionAvgOrderByAggregateInput
    _max?: QC_InspectionMaxOrderByAggregateInput
    _min?: QC_InspectionMinOrderByAggregateInput
    _sum?: QC_InspectionSumOrderByAggregateInput
  }

  export type QC_InspectionScalarWhereWithAggregatesInput = {
    AND?: QC_InspectionScalarWhereWithAggregatesInput | QC_InspectionScalarWhereWithAggregatesInput[]
    OR?: QC_InspectionScalarWhereWithAggregatesInput[]
    NOT?: QC_InspectionScalarWhereWithAggregatesInput | QC_InspectionScalarWhereWithAggregatesInput[]
    QC_ID?: IntWithAggregatesFilter<"QC_Inspection"> | number
    Batch_ID?: IntWithAggregatesFilter<"QC_Inspection"> | number
    Inspector_ID?: IntWithAggregatesFilter<"QC_Inspection"> | number
    Moisture?: DecimalNullableWithAggregatesFilter<"QC_Inspection"> | Decimal | DecimalJsLike | number | string | null
    Temperature?: DecimalNullableWithAggregatesFilter<"QC_Inspection"> | Decimal | DecimalJsLike | number | string | null
    Grade?: StringNullableWithAggregatesFilter<"QC_Inspection"> | string | null
    Result?: StringWithAggregatesFilter<"QC_Inspection"> | string
    Inspection_Date?: DateTimeWithAggregatesFilter<"QC_Inspection"> | Date | string
  }

  export type InventoryWhereInput = {
    AND?: InventoryWhereInput | InventoryWhereInput[]
    OR?: InventoryWhereInput[]
    NOT?: InventoryWhereInput | InventoryWhereInput[]
    Batch_ID?: IntFilter<"Inventory"> | number
    Available_Quantity?: DecimalFilter<"Inventory"> | Decimal | DecimalJsLike | number | string
    Location_ID?: IntNullableFilter<"Inventory"> | number | null
    batch?: XOR<BatchScalarRelationFilter, BatchWhereInput>
    location?: XOR<Storage_LocationNullableScalarRelationFilter, Storage_LocationWhereInput> | null
  }

  export type InventoryOrderByWithRelationInput = {
    Batch_ID?: SortOrder
    Available_Quantity?: SortOrder
    Location_ID?: SortOrderInput | SortOrder
    batch?: BatchOrderByWithRelationInput
    location?: Storage_LocationOrderByWithRelationInput
  }

  export type InventoryWhereUniqueInput = Prisma.AtLeast<{
    Batch_ID?: number
    AND?: InventoryWhereInput | InventoryWhereInput[]
    OR?: InventoryWhereInput[]
    NOT?: InventoryWhereInput | InventoryWhereInput[]
    Available_Quantity?: DecimalFilter<"Inventory"> | Decimal | DecimalJsLike | number | string
    Location_ID?: IntNullableFilter<"Inventory"> | number | null
    batch?: XOR<BatchScalarRelationFilter, BatchWhereInput>
    location?: XOR<Storage_LocationNullableScalarRelationFilter, Storage_LocationWhereInput> | null
  }, "Batch_ID">

  export type InventoryOrderByWithAggregationInput = {
    Batch_ID?: SortOrder
    Available_Quantity?: SortOrder
    Location_ID?: SortOrderInput | SortOrder
    _count?: InventoryCountOrderByAggregateInput
    _avg?: InventoryAvgOrderByAggregateInput
    _max?: InventoryMaxOrderByAggregateInput
    _min?: InventoryMinOrderByAggregateInput
    _sum?: InventorySumOrderByAggregateInput
  }

  export type InventoryScalarWhereWithAggregatesInput = {
    AND?: InventoryScalarWhereWithAggregatesInput | InventoryScalarWhereWithAggregatesInput[]
    OR?: InventoryScalarWhereWithAggregatesInput[]
    NOT?: InventoryScalarWhereWithAggregatesInput | InventoryScalarWhereWithAggregatesInput[]
    Batch_ID?: IntWithAggregatesFilter<"Inventory"> | number
    Available_Quantity?: DecimalWithAggregatesFilter<"Inventory"> | Decimal | DecimalJsLike | number | string
    Location_ID?: IntNullableWithAggregatesFilter<"Inventory"> | number | null
  }

  export type Storage_LocationWhereInput = {
    AND?: Storage_LocationWhereInput | Storage_LocationWhereInput[]
    OR?: Storage_LocationWhereInput[]
    NOT?: Storage_LocationWhereInput | Storage_LocationWhereInput[]
    Location_ID?: IntFilter<"Storage_Location"> | number
    Location_Name?: StringFilter<"Storage_Location"> | string
    Capacity?: DecimalNullableFilter<"Storage_Location"> | Decimal | DecimalJsLike | number | string | null
    inventories?: InventoryListRelationFilter
  }

  export type Storage_LocationOrderByWithRelationInput = {
    Location_ID?: SortOrder
    Location_Name?: SortOrder
    Capacity?: SortOrderInput | SortOrder
    inventories?: InventoryOrderByRelationAggregateInput
    _relevance?: Storage_LocationOrderByRelevanceInput
  }

  export type Storage_LocationWhereUniqueInput = Prisma.AtLeast<{
    Location_ID?: number
    AND?: Storage_LocationWhereInput | Storage_LocationWhereInput[]
    OR?: Storage_LocationWhereInput[]
    NOT?: Storage_LocationWhereInput | Storage_LocationWhereInput[]
    Location_Name?: StringFilter<"Storage_Location"> | string
    Capacity?: DecimalNullableFilter<"Storage_Location"> | Decimal | DecimalJsLike | number | string | null
    inventories?: InventoryListRelationFilter
  }, "Location_ID">

  export type Storage_LocationOrderByWithAggregationInput = {
    Location_ID?: SortOrder
    Location_Name?: SortOrder
    Capacity?: SortOrderInput | SortOrder
    _count?: Storage_LocationCountOrderByAggregateInput
    _avg?: Storage_LocationAvgOrderByAggregateInput
    _max?: Storage_LocationMaxOrderByAggregateInput
    _min?: Storage_LocationMinOrderByAggregateInput
    _sum?: Storage_LocationSumOrderByAggregateInput
  }

  export type Storage_LocationScalarWhereWithAggregatesInput = {
    AND?: Storage_LocationScalarWhereWithAggregatesInput | Storage_LocationScalarWhereWithAggregatesInput[]
    OR?: Storage_LocationScalarWhereWithAggregatesInput[]
    NOT?: Storage_LocationScalarWhereWithAggregatesInput | Storage_LocationScalarWhereWithAggregatesInput[]
    Location_ID?: IntWithAggregatesFilter<"Storage_Location"> | number
    Location_Name?: StringWithAggregatesFilter<"Storage_Location"> | string
    Capacity?: DecimalNullableWithAggregatesFilter<"Storage_Location"> | Decimal | DecimalJsLike | number | string | null
  }

  export type CustomerWhereInput = {
    AND?: CustomerWhereInput | CustomerWhereInput[]
    OR?: CustomerWhereInput[]
    NOT?: CustomerWhereInput | CustomerWhereInput[]
    Customer_ID?: IntFilter<"Customer"> | number
    Customer_Name?: StringFilter<"Customer"> | string
    Country?: StringNullableFilter<"Customer"> | string | null
    Contact_Info?: StringNullableFilter<"Customer"> | string | null
    orders?: Export_OrderListRelationFilter
  }

  export type CustomerOrderByWithRelationInput = {
    Customer_ID?: SortOrder
    Customer_Name?: SortOrder
    Country?: SortOrderInput | SortOrder
    Contact_Info?: SortOrderInput | SortOrder
    orders?: Export_OrderOrderByRelationAggregateInput
    _relevance?: CustomerOrderByRelevanceInput
  }

  export type CustomerWhereUniqueInput = Prisma.AtLeast<{
    Customer_ID?: number
    AND?: CustomerWhereInput | CustomerWhereInput[]
    OR?: CustomerWhereInput[]
    NOT?: CustomerWhereInput | CustomerWhereInput[]
    Customer_Name?: StringFilter<"Customer"> | string
    Country?: StringNullableFilter<"Customer"> | string | null
    Contact_Info?: StringNullableFilter<"Customer"> | string | null
    orders?: Export_OrderListRelationFilter
  }, "Customer_ID">

  export type CustomerOrderByWithAggregationInput = {
    Customer_ID?: SortOrder
    Customer_Name?: SortOrder
    Country?: SortOrderInput | SortOrder
    Contact_Info?: SortOrderInput | SortOrder
    _count?: CustomerCountOrderByAggregateInput
    _avg?: CustomerAvgOrderByAggregateInput
    _max?: CustomerMaxOrderByAggregateInput
    _min?: CustomerMinOrderByAggregateInput
    _sum?: CustomerSumOrderByAggregateInput
  }

  export type CustomerScalarWhereWithAggregatesInput = {
    AND?: CustomerScalarWhereWithAggregatesInput | CustomerScalarWhereWithAggregatesInput[]
    OR?: CustomerScalarWhereWithAggregatesInput[]
    NOT?: CustomerScalarWhereWithAggregatesInput | CustomerScalarWhereWithAggregatesInput[]
    Customer_ID?: IntWithAggregatesFilter<"Customer"> | number
    Customer_Name?: StringWithAggregatesFilter<"Customer"> | string
    Country?: StringNullableWithAggregatesFilter<"Customer"> | string | null
    Contact_Info?: StringNullableWithAggregatesFilter<"Customer"> | string | null
  }

  export type Export_OrderWhereInput = {
    AND?: Export_OrderWhereInput | Export_OrderWhereInput[]
    OR?: Export_OrderWhereInput[]
    NOT?: Export_OrderWhereInput | Export_OrderWhereInput[]
    Order_ID?: IntFilter<"Export_Order"> | number
    Customer_ID?: IntFilter<"Export_Order"> | number
    Order_Date?: DateTimeFilter<"Export_Order"> | Date | string
    Shipping_Date?: DateTimeNullableFilter<"Export_Order"> | Date | string | null
    Status?: StringFilter<"Export_Order"> | string
    customer?: XOR<CustomerScalarRelationFilter, CustomerWhereInput>
    items?: Order_ItemListRelationFilter
    shipments?: ShipmentListRelationFilter
  }

  export type Export_OrderOrderByWithRelationInput = {
    Order_ID?: SortOrder
    Customer_ID?: SortOrder
    Order_Date?: SortOrder
    Shipping_Date?: SortOrderInput | SortOrder
    Status?: SortOrder
    customer?: CustomerOrderByWithRelationInput
    items?: Order_ItemOrderByRelationAggregateInput
    shipments?: ShipmentOrderByRelationAggregateInput
    _relevance?: Export_OrderOrderByRelevanceInput
  }

  export type Export_OrderWhereUniqueInput = Prisma.AtLeast<{
    Order_ID?: number
    AND?: Export_OrderWhereInput | Export_OrderWhereInput[]
    OR?: Export_OrderWhereInput[]
    NOT?: Export_OrderWhereInput | Export_OrderWhereInput[]
    Customer_ID?: IntFilter<"Export_Order"> | number
    Order_Date?: DateTimeFilter<"Export_Order"> | Date | string
    Shipping_Date?: DateTimeNullableFilter<"Export_Order"> | Date | string | null
    Status?: StringFilter<"Export_Order"> | string
    customer?: XOR<CustomerScalarRelationFilter, CustomerWhereInput>
    items?: Order_ItemListRelationFilter
    shipments?: ShipmentListRelationFilter
  }, "Order_ID">

  export type Export_OrderOrderByWithAggregationInput = {
    Order_ID?: SortOrder
    Customer_ID?: SortOrder
    Order_Date?: SortOrder
    Shipping_Date?: SortOrderInput | SortOrder
    Status?: SortOrder
    _count?: Export_OrderCountOrderByAggregateInput
    _avg?: Export_OrderAvgOrderByAggregateInput
    _max?: Export_OrderMaxOrderByAggregateInput
    _min?: Export_OrderMinOrderByAggregateInput
    _sum?: Export_OrderSumOrderByAggregateInput
  }

  export type Export_OrderScalarWhereWithAggregatesInput = {
    AND?: Export_OrderScalarWhereWithAggregatesInput | Export_OrderScalarWhereWithAggregatesInput[]
    OR?: Export_OrderScalarWhereWithAggregatesInput[]
    NOT?: Export_OrderScalarWhereWithAggregatesInput | Export_OrderScalarWhereWithAggregatesInput[]
    Order_ID?: IntWithAggregatesFilter<"Export_Order"> | number
    Customer_ID?: IntWithAggregatesFilter<"Export_Order"> | number
    Order_Date?: DateTimeWithAggregatesFilter<"Export_Order"> | Date | string
    Shipping_Date?: DateTimeNullableWithAggregatesFilter<"Export_Order"> | Date | string | null
    Status?: StringWithAggregatesFilter<"Export_Order"> | string
  }

  export type Order_ItemWhereInput = {
    AND?: Order_ItemWhereInput | Order_ItemWhereInput[]
    OR?: Order_ItemWhereInput[]
    NOT?: Order_ItemWhereInput | Order_ItemWhereInput[]
    Order_ID?: IntFilter<"Order_Item"> | number
    Product_ID?: IntFilter<"Order_Item"> | number
    Quantity?: DecimalFilter<"Order_Item"> | Decimal | DecimalJsLike | number | string
    Price?: DecimalFilter<"Order_Item"> | Decimal | DecimalJsLike | number | string
    order?: XOR<Export_OrderScalarRelationFilter, Export_OrderWhereInput>
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }

  export type Order_ItemOrderByWithRelationInput = {
    Order_ID?: SortOrder
    Product_ID?: SortOrder
    Quantity?: SortOrder
    Price?: SortOrder
    order?: Export_OrderOrderByWithRelationInput
    product?: ProductOrderByWithRelationInput
  }

  export type Order_ItemWhereUniqueInput = Prisma.AtLeast<{
    Order_ID_Product_ID?: Order_ItemOrder_IDProduct_IDCompoundUniqueInput
    AND?: Order_ItemWhereInput | Order_ItemWhereInput[]
    OR?: Order_ItemWhereInput[]
    NOT?: Order_ItemWhereInput | Order_ItemWhereInput[]
    Order_ID?: IntFilter<"Order_Item"> | number
    Product_ID?: IntFilter<"Order_Item"> | number
    Quantity?: DecimalFilter<"Order_Item"> | Decimal | DecimalJsLike | number | string
    Price?: DecimalFilter<"Order_Item"> | Decimal | DecimalJsLike | number | string
    order?: XOR<Export_OrderScalarRelationFilter, Export_OrderWhereInput>
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }, "Order_ID_Product_ID">

  export type Order_ItemOrderByWithAggregationInput = {
    Order_ID?: SortOrder
    Product_ID?: SortOrder
    Quantity?: SortOrder
    Price?: SortOrder
    _count?: Order_ItemCountOrderByAggregateInput
    _avg?: Order_ItemAvgOrderByAggregateInput
    _max?: Order_ItemMaxOrderByAggregateInput
    _min?: Order_ItemMinOrderByAggregateInput
    _sum?: Order_ItemSumOrderByAggregateInput
  }

  export type Order_ItemScalarWhereWithAggregatesInput = {
    AND?: Order_ItemScalarWhereWithAggregatesInput | Order_ItemScalarWhereWithAggregatesInput[]
    OR?: Order_ItemScalarWhereWithAggregatesInput[]
    NOT?: Order_ItemScalarWhereWithAggregatesInput | Order_ItemScalarWhereWithAggregatesInput[]
    Order_ID?: IntWithAggregatesFilter<"Order_Item"> | number
    Product_ID?: IntWithAggregatesFilter<"Order_Item"> | number
    Quantity?: DecimalWithAggregatesFilter<"Order_Item"> | Decimal | DecimalJsLike | number | string
    Price?: DecimalWithAggregatesFilter<"Order_Item"> | Decimal | DecimalJsLike | number | string
  }

  export type ShipmentWhereInput = {
    AND?: ShipmentWhereInput | ShipmentWhereInput[]
    OR?: ShipmentWhereInput[]
    NOT?: ShipmentWhereInput | ShipmentWhereInput[]
    Shipment_ID?: IntFilter<"Shipment"> | number
    Order_ID?: IntFilter<"Shipment"> | number
    Shipment_Date?: DateTimeFilter<"Shipment"> | Date | string
    Carrier?: StringNullableFilter<"Shipment"> | string | null
    Vehicle_Number?: StringNullableFilter<"Shipment"> | string | null
    order?: XOR<Export_OrderScalarRelationFilter, Export_OrderWhereInput>
    documents?: Export_DocumentListRelationFilter
  }

  export type ShipmentOrderByWithRelationInput = {
    Shipment_ID?: SortOrder
    Order_ID?: SortOrder
    Shipment_Date?: SortOrder
    Carrier?: SortOrderInput | SortOrder
    Vehicle_Number?: SortOrderInput | SortOrder
    order?: Export_OrderOrderByWithRelationInput
    documents?: Export_DocumentOrderByRelationAggregateInput
    _relevance?: ShipmentOrderByRelevanceInput
  }

  export type ShipmentWhereUniqueInput = Prisma.AtLeast<{
    Shipment_ID?: number
    AND?: ShipmentWhereInput | ShipmentWhereInput[]
    OR?: ShipmentWhereInput[]
    NOT?: ShipmentWhereInput | ShipmentWhereInput[]
    Order_ID?: IntFilter<"Shipment"> | number
    Shipment_Date?: DateTimeFilter<"Shipment"> | Date | string
    Carrier?: StringNullableFilter<"Shipment"> | string | null
    Vehicle_Number?: StringNullableFilter<"Shipment"> | string | null
    order?: XOR<Export_OrderScalarRelationFilter, Export_OrderWhereInput>
    documents?: Export_DocumentListRelationFilter
  }, "Shipment_ID">

  export type ShipmentOrderByWithAggregationInput = {
    Shipment_ID?: SortOrder
    Order_ID?: SortOrder
    Shipment_Date?: SortOrder
    Carrier?: SortOrderInput | SortOrder
    Vehicle_Number?: SortOrderInput | SortOrder
    _count?: ShipmentCountOrderByAggregateInput
    _avg?: ShipmentAvgOrderByAggregateInput
    _max?: ShipmentMaxOrderByAggregateInput
    _min?: ShipmentMinOrderByAggregateInput
    _sum?: ShipmentSumOrderByAggregateInput
  }

  export type ShipmentScalarWhereWithAggregatesInput = {
    AND?: ShipmentScalarWhereWithAggregatesInput | ShipmentScalarWhereWithAggregatesInput[]
    OR?: ShipmentScalarWhereWithAggregatesInput[]
    NOT?: ShipmentScalarWhereWithAggregatesInput | ShipmentScalarWhereWithAggregatesInput[]
    Shipment_ID?: IntWithAggregatesFilter<"Shipment"> | number
    Order_ID?: IntWithAggregatesFilter<"Shipment"> | number
    Shipment_Date?: DateTimeWithAggregatesFilter<"Shipment"> | Date | string
    Carrier?: StringNullableWithAggregatesFilter<"Shipment"> | string | null
    Vehicle_Number?: StringNullableWithAggregatesFilter<"Shipment"> | string | null
  }

  export type Export_DocumentWhereInput = {
    AND?: Export_DocumentWhereInput | Export_DocumentWhereInput[]
    OR?: Export_DocumentWhereInput[]
    NOT?: Export_DocumentWhereInput | Export_DocumentWhereInput[]
    Document_ID?: IntFilter<"Export_Document"> | number
    Shipment_ID?: IntFilter<"Export_Document"> | number
    Document_Type?: StringFilter<"Export_Document"> | string
    File_Path?: StringNullableFilter<"Export_Document"> | string | null
    Generated_Date?: DateTimeFilter<"Export_Document"> | Date | string
    shipment?: XOR<ShipmentScalarRelationFilter, ShipmentWhereInput>
  }

  export type Export_DocumentOrderByWithRelationInput = {
    Document_ID?: SortOrder
    Shipment_ID?: SortOrder
    Document_Type?: SortOrder
    File_Path?: SortOrderInput | SortOrder
    Generated_Date?: SortOrder
    shipment?: ShipmentOrderByWithRelationInput
    _relevance?: Export_DocumentOrderByRelevanceInput
  }

  export type Export_DocumentWhereUniqueInput = Prisma.AtLeast<{
    Document_ID?: number
    AND?: Export_DocumentWhereInput | Export_DocumentWhereInput[]
    OR?: Export_DocumentWhereInput[]
    NOT?: Export_DocumentWhereInput | Export_DocumentWhereInput[]
    Shipment_ID?: IntFilter<"Export_Document"> | number
    Document_Type?: StringFilter<"Export_Document"> | string
    File_Path?: StringNullableFilter<"Export_Document"> | string | null
    Generated_Date?: DateTimeFilter<"Export_Document"> | Date | string
    shipment?: XOR<ShipmentScalarRelationFilter, ShipmentWhereInput>
  }, "Document_ID">

  export type Export_DocumentOrderByWithAggregationInput = {
    Document_ID?: SortOrder
    Shipment_ID?: SortOrder
    Document_Type?: SortOrder
    File_Path?: SortOrderInput | SortOrder
    Generated_Date?: SortOrder
    _count?: Export_DocumentCountOrderByAggregateInput
    _avg?: Export_DocumentAvgOrderByAggregateInput
    _max?: Export_DocumentMaxOrderByAggregateInput
    _min?: Export_DocumentMinOrderByAggregateInput
    _sum?: Export_DocumentSumOrderByAggregateInput
  }

  export type Export_DocumentScalarWhereWithAggregatesInput = {
    AND?: Export_DocumentScalarWhereWithAggregatesInput | Export_DocumentScalarWhereWithAggregatesInput[]
    OR?: Export_DocumentScalarWhereWithAggregatesInput[]
    NOT?: Export_DocumentScalarWhereWithAggregatesInput | Export_DocumentScalarWhereWithAggregatesInput[]
    Document_ID?: IntWithAggregatesFilter<"Export_Document"> | number
    Shipment_ID?: IntWithAggregatesFilter<"Export_Document"> | number
    Document_Type?: StringWithAggregatesFilter<"Export_Document"> | string
    File_Path?: StringNullableWithAggregatesFilter<"Export_Document"> | string | null
    Generated_Date?: DateTimeWithAggregatesFilter<"Export_Document"> | Date | string
  }

  export type RoleWhereInput = {
    AND?: RoleWhereInput | RoleWhereInput[]
    OR?: RoleWhereInput[]
    NOT?: RoleWhereInput | RoleWhereInput[]
    Role_ID?: IntFilter<"Role"> | number
    Role_Name?: StringFilter<"Role"> | string
    Permissions?: StringNullableFilter<"Role"> | string | null
    Created_At?: DateTimeFilter<"Role"> | Date | string
    users?: UserListRelationFilter
  }

  export type RoleOrderByWithRelationInput = {
    Role_ID?: SortOrder
    Role_Name?: SortOrder
    Permissions?: SortOrderInput | SortOrder
    Created_At?: SortOrder
    users?: UserOrderByRelationAggregateInput
    _relevance?: RoleOrderByRelevanceInput
  }

  export type RoleWhereUniqueInput = Prisma.AtLeast<{
    Role_ID?: number
    Role_Name?: string
    AND?: RoleWhereInput | RoleWhereInput[]
    OR?: RoleWhereInput[]
    NOT?: RoleWhereInput | RoleWhereInput[]
    Permissions?: StringNullableFilter<"Role"> | string | null
    Created_At?: DateTimeFilter<"Role"> | Date | string
    users?: UserListRelationFilter
  }, "Role_ID" | "Role_Name">

  export type RoleOrderByWithAggregationInput = {
    Role_ID?: SortOrder
    Role_Name?: SortOrder
    Permissions?: SortOrderInput | SortOrder
    Created_At?: SortOrder
    _count?: RoleCountOrderByAggregateInput
    _avg?: RoleAvgOrderByAggregateInput
    _max?: RoleMaxOrderByAggregateInput
    _min?: RoleMinOrderByAggregateInput
    _sum?: RoleSumOrderByAggregateInput
  }

  export type RoleScalarWhereWithAggregatesInput = {
    AND?: RoleScalarWhereWithAggregatesInput | RoleScalarWhereWithAggregatesInput[]
    OR?: RoleScalarWhereWithAggregatesInput[]
    NOT?: RoleScalarWhereWithAggregatesInput | RoleScalarWhereWithAggregatesInput[]
    Role_ID?: IntWithAggregatesFilter<"Role"> | number
    Role_Name?: StringWithAggregatesFilter<"Role"> | string
    Permissions?: StringNullableWithAggregatesFilter<"Role"> | string | null
    Created_At?: DateTimeWithAggregatesFilter<"Role"> | Date | string
  }

  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    User_ID?: IntFilter<"User"> | number
    Full_Name?: StringFilter<"User"> | string
    Role_ID?: IntFilter<"User"> | number
    Email?: StringFilter<"User"> | string
    Password_Hash?: StringFilter<"User"> | string
    role?: XOR<RoleScalarRelationFilter, RoleWhereInput>
    qc_inspections?: QC_InspectionListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    User_ID?: SortOrder
    Full_Name?: SortOrder
    Role_ID?: SortOrder
    Email?: SortOrder
    Password_Hash?: SortOrder
    role?: RoleOrderByWithRelationInput
    qc_inspections?: QC_InspectionOrderByRelationAggregateInput
    _relevance?: UserOrderByRelevanceInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    User_ID?: number
    Email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    Full_Name?: StringFilter<"User"> | string
    Role_ID?: IntFilter<"User"> | number
    Password_Hash?: StringFilter<"User"> | string
    role?: XOR<RoleScalarRelationFilter, RoleWhereInput>
    qc_inspections?: QC_InspectionListRelationFilter
  }, "User_ID" | "Email">

  export type UserOrderByWithAggregationInput = {
    User_ID?: SortOrder
    Full_Name?: SortOrder
    Role_ID?: SortOrder
    Email?: SortOrder
    Password_Hash?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    User_ID?: IntWithAggregatesFilter<"User"> | number
    Full_Name?: StringWithAggregatesFilter<"User"> | string
    Role_ID?: IntWithAggregatesFilter<"User"> | number
    Email?: StringWithAggregatesFilter<"User"> | string
    Password_Hash?: StringWithAggregatesFilter<"User"> | string
  }

  export type SupplierCreateInput = {
    Supplier_ID: number
    Supplier_Name: string
    Address?: string | null
    Phone?: string | null
    Status?: string
    batches?: BatchCreateNestedManyWithoutSupplierInput
  }

  export type SupplierUncheckedCreateInput = {
    Supplier_ID: number
    Supplier_Name: string
    Address?: string | null
    Phone?: string | null
    Status?: string
    batches?: BatchUncheckedCreateNestedManyWithoutSupplierInput
  }

  export type SupplierUpdateInput = {
    Supplier_ID?: IntFieldUpdateOperationsInput | number
    Supplier_Name?: StringFieldUpdateOperationsInput | string
    Address?: NullableStringFieldUpdateOperationsInput | string | null
    Phone?: NullableStringFieldUpdateOperationsInput | string | null
    Status?: StringFieldUpdateOperationsInput | string
    batches?: BatchUpdateManyWithoutSupplierNestedInput
  }

  export type SupplierUncheckedUpdateInput = {
    Supplier_ID?: IntFieldUpdateOperationsInput | number
    Supplier_Name?: StringFieldUpdateOperationsInput | string
    Address?: NullableStringFieldUpdateOperationsInput | string | null
    Phone?: NullableStringFieldUpdateOperationsInput | string | null
    Status?: StringFieldUpdateOperationsInput | string
    batches?: BatchUncheckedUpdateManyWithoutSupplierNestedInput
  }

  export type SupplierCreateManyInput = {
    Supplier_ID: number
    Supplier_Name: string
    Address?: string | null
    Phone?: string | null
    Status?: string
  }

  export type SupplierUpdateManyMutationInput = {
    Supplier_ID?: IntFieldUpdateOperationsInput | number
    Supplier_Name?: StringFieldUpdateOperationsInput | string
    Address?: NullableStringFieldUpdateOperationsInput | string | null
    Phone?: NullableStringFieldUpdateOperationsInput | string | null
    Status?: StringFieldUpdateOperationsInput | string
  }

  export type SupplierUncheckedUpdateManyInput = {
    Supplier_ID?: IntFieldUpdateOperationsInput | number
    Supplier_Name?: StringFieldUpdateOperationsInput | string
    Address?: NullableStringFieldUpdateOperationsInput | string | null
    Phone?: NullableStringFieldUpdateOperationsInput | string | null
    Status?: StringFieldUpdateOperationsInput | string
  }

  export type ProductCreateInput = {
    Product_ID: number
    Species: string
    Category?: string | null
    Description?: string | null
    batches?: BatchCreateNestedManyWithoutProductInput
    order_items?: Order_ItemCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateInput = {
    Product_ID: number
    Species: string
    Category?: string | null
    Description?: string | null
    batches?: BatchUncheckedCreateNestedManyWithoutProductInput
    order_items?: Order_ItemUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductUpdateInput = {
    Product_ID?: IntFieldUpdateOperationsInput | number
    Species?: StringFieldUpdateOperationsInput | string
    Category?: NullableStringFieldUpdateOperationsInput | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    batches?: BatchUpdateManyWithoutProductNestedInput
    order_items?: Order_ItemUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateInput = {
    Product_ID?: IntFieldUpdateOperationsInput | number
    Species?: StringFieldUpdateOperationsInput | string
    Category?: NullableStringFieldUpdateOperationsInput | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    batches?: BatchUncheckedUpdateManyWithoutProductNestedInput
    order_items?: Order_ItemUncheckedUpdateManyWithoutProductNestedInput
  }

  export type ProductCreateManyInput = {
    Product_ID: number
    Species: string
    Category?: string | null
    Description?: string | null
  }

  export type ProductUpdateManyMutationInput = {
    Product_ID?: IntFieldUpdateOperationsInput | number
    Species?: StringFieldUpdateOperationsInput | string
    Category?: NullableStringFieldUpdateOperationsInput | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ProductUncheckedUpdateManyInput = {
    Product_ID?: IntFieldUpdateOperationsInput | number
    Species?: StringFieldUpdateOperationsInput | string
    Category?: NullableStringFieldUpdateOperationsInput | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type BatchCreateInput = {
    Batch_ID: number
    Date_Received: Date | string
    Weight: Decimal | DecimalJsLike | number | string
    Status?: string
    supplier: SupplierCreateNestedOneWithoutBatchesInput
    product: ProductCreateNestedOneWithoutBatchesInput
    qc_inspections?: QC_InspectionCreateNestedManyWithoutBatchInput
    inventory?: InventoryCreateNestedOneWithoutBatchInput
  }

  export type BatchUncheckedCreateInput = {
    Batch_ID: number
    Supplier_ID: number
    Product_ID: number
    Date_Received: Date | string
    Weight: Decimal | DecimalJsLike | number | string
    Status?: string
    qc_inspections?: QC_InspectionUncheckedCreateNestedManyWithoutBatchInput
    inventory?: InventoryUncheckedCreateNestedOneWithoutBatchInput
  }

  export type BatchUpdateInput = {
    Batch_ID?: IntFieldUpdateOperationsInput | number
    Date_Received?: DateTimeFieldUpdateOperationsInput | Date | string
    Weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Status?: StringFieldUpdateOperationsInput | string
    supplier?: SupplierUpdateOneRequiredWithoutBatchesNestedInput
    product?: ProductUpdateOneRequiredWithoutBatchesNestedInput
    qc_inspections?: QC_InspectionUpdateManyWithoutBatchNestedInput
    inventory?: InventoryUpdateOneWithoutBatchNestedInput
  }

  export type BatchUncheckedUpdateInput = {
    Batch_ID?: IntFieldUpdateOperationsInput | number
    Supplier_ID?: IntFieldUpdateOperationsInput | number
    Product_ID?: IntFieldUpdateOperationsInput | number
    Date_Received?: DateTimeFieldUpdateOperationsInput | Date | string
    Weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Status?: StringFieldUpdateOperationsInput | string
    qc_inspections?: QC_InspectionUncheckedUpdateManyWithoutBatchNestedInput
    inventory?: InventoryUncheckedUpdateOneWithoutBatchNestedInput
  }

  export type BatchCreateManyInput = {
    Batch_ID: number
    Supplier_ID: number
    Product_ID: number
    Date_Received: Date | string
    Weight: Decimal | DecimalJsLike | number | string
    Status?: string
  }

  export type BatchUpdateManyMutationInput = {
    Batch_ID?: IntFieldUpdateOperationsInput | number
    Date_Received?: DateTimeFieldUpdateOperationsInput | Date | string
    Weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Status?: StringFieldUpdateOperationsInput | string
  }

  export type BatchUncheckedUpdateManyInput = {
    Batch_ID?: IntFieldUpdateOperationsInput | number
    Supplier_ID?: IntFieldUpdateOperationsInput | number
    Product_ID?: IntFieldUpdateOperationsInput | number
    Date_Received?: DateTimeFieldUpdateOperationsInput | Date | string
    Weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Status?: StringFieldUpdateOperationsInput | string
  }

  export type QC_InspectionCreateInput = {
    QC_ID: number
    Moisture?: Decimal | DecimalJsLike | number | string | null
    Temperature?: Decimal | DecimalJsLike | number | string | null
    Grade?: string | null
    Result: string
    Inspection_Date?: Date | string
    batch: BatchCreateNestedOneWithoutQc_inspectionsInput
    inspector: UserCreateNestedOneWithoutQc_inspectionsInput
  }

  export type QC_InspectionUncheckedCreateInput = {
    QC_ID: number
    Batch_ID: number
    Inspector_ID: number
    Moisture?: Decimal | DecimalJsLike | number | string | null
    Temperature?: Decimal | DecimalJsLike | number | string | null
    Grade?: string | null
    Result: string
    Inspection_Date?: Date | string
  }

  export type QC_InspectionUpdateInput = {
    QC_ID?: IntFieldUpdateOperationsInput | number
    Moisture?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    Temperature?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    Grade?: NullableStringFieldUpdateOperationsInput | string | null
    Result?: StringFieldUpdateOperationsInput | string
    Inspection_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    batch?: BatchUpdateOneRequiredWithoutQc_inspectionsNestedInput
    inspector?: UserUpdateOneRequiredWithoutQc_inspectionsNestedInput
  }

  export type QC_InspectionUncheckedUpdateInput = {
    QC_ID?: IntFieldUpdateOperationsInput | number
    Batch_ID?: IntFieldUpdateOperationsInput | number
    Inspector_ID?: IntFieldUpdateOperationsInput | number
    Moisture?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    Temperature?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    Grade?: NullableStringFieldUpdateOperationsInput | string | null
    Result?: StringFieldUpdateOperationsInput | string
    Inspection_Date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type QC_InspectionCreateManyInput = {
    QC_ID: number
    Batch_ID: number
    Inspector_ID: number
    Moisture?: Decimal | DecimalJsLike | number | string | null
    Temperature?: Decimal | DecimalJsLike | number | string | null
    Grade?: string | null
    Result: string
    Inspection_Date?: Date | string
  }

  export type QC_InspectionUpdateManyMutationInput = {
    QC_ID?: IntFieldUpdateOperationsInput | number
    Moisture?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    Temperature?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    Grade?: NullableStringFieldUpdateOperationsInput | string | null
    Result?: StringFieldUpdateOperationsInput | string
    Inspection_Date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type QC_InspectionUncheckedUpdateManyInput = {
    QC_ID?: IntFieldUpdateOperationsInput | number
    Batch_ID?: IntFieldUpdateOperationsInput | number
    Inspector_ID?: IntFieldUpdateOperationsInput | number
    Moisture?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    Temperature?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    Grade?: NullableStringFieldUpdateOperationsInput | string | null
    Result?: StringFieldUpdateOperationsInput | string
    Inspection_Date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryCreateInput = {
    Available_Quantity?: Decimal | DecimalJsLike | number | string
    batch: BatchCreateNestedOneWithoutInventoryInput
    location?: Storage_LocationCreateNestedOneWithoutInventoriesInput
  }

  export type InventoryUncheckedCreateInput = {
    Batch_ID: number
    Available_Quantity?: Decimal | DecimalJsLike | number | string
    Location_ID?: number | null
  }

  export type InventoryUpdateInput = {
    Available_Quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    batch?: BatchUpdateOneRequiredWithoutInventoryNestedInput
    location?: Storage_LocationUpdateOneWithoutInventoriesNestedInput
  }

  export type InventoryUncheckedUpdateInput = {
    Batch_ID?: IntFieldUpdateOperationsInput | number
    Available_Quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Location_ID?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type InventoryCreateManyInput = {
    Batch_ID: number
    Available_Quantity?: Decimal | DecimalJsLike | number | string
    Location_ID?: number | null
  }

  export type InventoryUpdateManyMutationInput = {
    Available_Quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type InventoryUncheckedUpdateManyInput = {
    Batch_ID?: IntFieldUpdateOperationsInput | number
    Available_Quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Location_ID?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type Storage_LocationCreateInput = {
    Location_ID: number
    Location_Name: string
    Capacity?: Decimal | DecimalJsLike | number | string | null
    inventories?: InventoryCreateNestedManyWithoutLocationInput
  }

  export type Storage_LocationUncheckedCreateInput = {
    Location_ID: number
    Location_Name: string
    Capacity?: Decimal | DecimalJsLike | number | string | null
    inventories?: InventoryUncheckedCreateNestedManyWithoutLocationInput
  }

  export type Storage_LocationUpdateInput = {
    Location_ID?: IntFieldUpdateOperationsInput | number
    Location_Name?: StringFieldUpdateOperationsInput | string
    Capacity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    inventories?: InventoryUpdateManyWithoutLocationNestedInput
  }

  export type Storage_LocationUncheckedUpdateInput = {
    Location_ID?: IntFieldUpdateOperationsInput | number
    Location_Name?: StringFieldUpdateOperationsInput | string
    Capacity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    inventories?: InventoryUncheckedUpdateManyWithoutLocationNestedInput
  }

  export type Storage_LocationCreateManyInput = {
    Location_ID: number
    Location_Name: string
    Capacity?: Decimal | DecimalJsLike | number | string | null
  }

  export type Storage_LocationUpdateManyMutationInput = {
    Location_ID?: IntFieldUpdateOperationsInput | number
    Location_Name?: StringFieldUpdateOperationsInput | string
    Capacity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type Storage_LocationUncheckedUpdateManyInput = {
    Location_ID?: IntFieldUpdateOperationsInput | number
    Location_Name?: StringFieldUpdateOperationsInput | string
    Capacity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type CustomerCreateInput = {
    Customer_ID: number
    Customer_Name: string
    Country?: string | null
    Contact_Info?: string | null
    orders?: Export_OrderCreateNestedManyWithoutCustomerInput
  }

  export type CustomerUncheckedCreateInput = {
    Customer_ID: number
    Customer_Name: string
    Country?: string | null
    Contact_Info?: string | null
    orders?: Export_OrderUncheckedCreateNestedManyWithoutCustomerInput
  }

  export type CustomerUpdateInput = {
    Customer_ID?: IntFieldUpdateOperationsInput | number
    Customer_Name?: StringFieldUpdateOperationsInput | string
    Country?: NullableStringFieldUpdateOperationsInput | string | null
    Contact_Info?: NullableStringFieldUpdateOperationsInput | string | null
    orders?: Export_OrderUpdateManyWithoutCustomerNestedInput
  }

  export type CustomerUncheckedUpdateInput = {
    Customer_ID?: IntFieldUpdateOperationsInput | number
    Customer_Name?: StringFieldUpdateOperationsInput | string
    Country?: NullableStringFieldUpdateOperationsInput | string | null
    Contact_Info?: NullableStringFieldUpdateOperationsInput | string | null
    orders?: Export_OrderUncheckedUpdateManyWithoutCustomerNestedInput
  }

  export type CustomerCreateManyInput = {
    Customer_ID: number
    Customer_Name: string
    Country?: string | null
    Contact_Info?: string | null
  }

  export type CustomerUpdateManyMutationInput = {
    Customer_ID?: IntFieldUpdateOperationsInput | number
    Customer_Name?: StringFieldUpdateOperationsInput | string
    Country?: NullableStringFieldUpdateOperationsInput | string | null
    Contact_Info?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CustomerUncheckedUpdateManyInput = {
    Customer_ID?: IntFieldUpdateOperationsInput | number
    Customer_Name?: StringFieldUpdateOperationsInput | string
    Country?: NullableStringFieldUpdateOperationsInput | string | null
    Contact_Info?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type Export_OrderCreateInput = {
    Order_ID: number
    Order_Date: Date | string
    Shipping_Date?: Date | string | null
    Status?: string
    customer: CustomerCreateNestedOneWithoutOrdersInput
    items?: Order_ItemCreateNestedManyWithoutOrderInput
    shipments?: ShipmentCreateNestedManyWithoutOrderInput
  }

  export type Export_OrderUncheckedCreateInput = {
    Order_ID: number
    Customer_ID: number
    Order_Date: Date | string
    Shipping_Date?: Date | string | null
    Status?: string
    items?: Order_ItemUncheckedCreateNestedManyWithoutOrderInput
    shipments?: ShipmentUncheckedCreateNestedManyWithoutOrderInput
  }

  export type Export_OrderUpdateInput = {
    Order_ID?: IntFieldUpdateOperationsInput | number
    Order_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    Shipping_Date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Status?: StringFieldUpdateOperationsInput | string
    customer?: CustomerUpdateOneRequiredWithoutOrdersNestedInput
    items?: Order_ItemUpdateManyWithoutOrderNestedInput
    shipments?: ShipmentUpdateManyWithoutOrderNestedInput
  }

  export type Export_OrderUncheckedUpdateInput = {
    Order_ID?: IntFieldUpdateOperationsInput | number
    Customer_ID?: IntFieldUpdateOperationsInput | number
    Order_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    Shipping_Date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Status?: StringFieldUpdateOperationsInput | string
    items?: Order_ItemUncheckedUpdateManyWithoutOrderNestedInput
    shipments?: ShipmentUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type Export_OrderCreateManyInput = {
    Order_ID: number
    Customer_ID: number
    Order_Date: Date | string
    Shipping_Date?: Date | string | null
    Status?: string
  }

  export type Export_OrderUpdateManyMutationInput = {
    Order_ID?: IntFieldUpdateOperationsInput | number
    Order_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    Shipping_Date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Status?: StringFieldUpdateOperationsInput | string
  }

  export type Export_OrderUncheckedUpdateManyInput = {
    Order_ID?: IntFieldUpdateOperationsInput | number
    Customer_ID?: IntFieldUpdateOperationsInput | number
    Order_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    Shipping_Date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Status?: StringFieldUpdateOperationsInput | string
  }

  export type Order_ItemCreateInput = {
    Quantity: Decimal | DecimalJsLike | number | string
    Price: Decimal | DecimalJsLike | number | string
    order: Export_OrderCreateNestedOneWithoutItemsInput
    product: ProductCreateNestedOneWithoutOrder_itemsInput
  }

  export type Order_ItemUncheckedCreateInput = {
    Order_ID: number
    Product_ID: number
    Quantity: Decimal | DecimalJsLike | number | string
    Price: Decimal | DecimalJsLike | number | string
  }

  export type Order_ItemUpdateInput = {
    Quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    order?: Export_OrderUpdateOneRequiredWithoutItemsNestedInput
    product?: ProductUpdateOneRequiredWithoutOrder_itemsNestedInput
  }

  export type Order_ItemUncheckedUpdateInput = {
    Order_ID?: IntFieldUpdateOperationsInput | number
    Product_ID?: IntFieldUpdateOperationsInput | number
    Quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type Order_ItemCreateManyInput = {
    Order_ID: number
    Product_ID: number
    Quantity: Decimal | DecimalJsLike | number | string
    Price: Decimal | DecimalJsLike | number | string
  }

  export type Order_ItemUpdateManyMutationInput = {
    Quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type Order_ItemUncheckedUpdateManyInput = {
    Order_ID?: IntFieldUpdateOperationsInput | number
    Product_ID?: IntFieldUpdateOperationsInput | number
    Quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type ShipmentCreateInput = {
    Shipment_ID: number
    Shipment_Date: Date | string
    Carrier?: string | null
    Vehicle_Number?: string | null
    order: Export_OrderCreateNestedOneWithoutShipmentsInput
    documents?: Export_DocumentCreateNestedManyWithoutShipmentInput
  }

  export type ShipmentUncheckedCreateInput = {
    Shipment_ID: number
    Order_ID: number
    Shipment_Date: Date | string
    Carrier?: string | null
    Vehicle_Number?: string | null
    documents?: Export_DocumentUncheckedCreateNestedManyWithoutShipmentInput
  }

  export type ShipmentUpdateInput = {
    Shipment_ID?: IntFieldUpdateOperationsInput | number
    Shipment_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    Carrier?: NullableStringFieldUpdateOperationsInput | string | null
    Vehicle_Number?: NullableStringFieldUpdateOperationsInput | string | null
    order?: Export_OrderUpdateOneRequiredWithoutShipmentsNestedInput
    documents?: Export_DocumentUpdateManyWithoutShipmentNestedInput
  }

  export type ShipmentUncheckedUpdateInput = {
    Shipment_ID?: IntFieldUpdateOperationsInput | number
    Order_ID?: IntFieldUpdateOperationsInput | number
    Shipment_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    Carrier?: NullableStringFieldUpdateOperationsInput | string | null
    Vehicle_Number?: NullableStringFieldUpdateOperationsInput | string | null
    documents?: Export_DocumentUncheckedUpdateManyWithoutShipmentNestedInput
  }

  export type ShipmentCreateManyInput = {
    Shipment_ID: number
    Order_ID: number
    Shipment_Date: Date | string
    Carrier?: string | null
    Vehicle_Number?: string | null
  }

  export type ShipmentUpdateManyMutationInput = {
    Shipment_ID?: IntFieldUpdateOperationsInput | number
    Shipment_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    Carrier?: NullableStringFieldUpdateOperationsInput | string | null
    Vehicle_Number?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ShipmentUncheckedUpdateManyInput = {
    Shipment_ID?: IntFieldUpdateOperationsInput | number
    Order_ID?: IntFieldUpdateOperationsInput | number
    Shipment_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    Carrier?: NullableStringFieldUpdateOperationsInput | string | null
    Vehicle_Number?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type Export_DocumentCreateInput = {
    Document_ID: number
    Document_Type: string
    File_Path?: string | null
    Generated_Date?: Date | string
    shipment: ShipmentCreateNestedOneWithoutDocumentsInput
  }

  export type Export_DocumentUncheckedCreateInput = {
    Document_ID: number
    Shipment_ID: number
    Document_Type: string
    File_Path?: string | null
    Generated_Date?: Date | string
  }

  export type Export_DocumentUpdateInput = {
    Document_ID?: IntFieldUpdateOperationsInput | number
    Document_Type?: StringFieldUpdateOperationsInput | string
    File_Path?: NullableStringFieldUpdateOperationsInput | string | null
    Generated_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    shipment?: ShipmentUpdateOneRequiredWithoutDocumentsNestedInput
  }

  export type Export_DocumentUncheckedUpdateInput = {
    Document_ID?: IntFieldUpdateOperationsInput | number
    Shipment_ID?: IntFieldUpdateOperationsInput | number
    Document_Type?: StringFieldUpdateOperationsInput | string
    File_Path?: NullableStringFieldUpdateOperationsInput | string | null
    Generated_Date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type Export_DocumentCreateManyInput = {
    Document_ID: number
    Shipment_ID: number
    Document_Type: string
    File_Path?: string | null
    Generated_Date?: Date | string
  }

  export type Export_DocumentUpdateManyMutationInput = {
    Document_ID?: IntFieldUpdateOperationsInput | number
    Document_Type?: StringFieldUpdateOperationsInput | string
    File_Path?: NullableStringFieldUpdateOperationsInput | string | null
    Generated_Date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type Export_DocumentUncheckedUpdateManyInput = {
    Document_ID?: IntFieldUpdateOperationsInput | number
    Shipment_ID?: IntFieldUpdateOperationsInput | number
    Document_Type?: StringFieldUpdateOperationsInput | string
    File_Path?: NullableStringFieldUpdateOperationsInput | string | null
    Generated_Date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RoleCreateInput = {
    Role_ID: number
    Role_Name: string
    Permissions?: string | null
    Created_At?: Date | string
    users?: UserCreateNestedManyWithoutRoleInput
  }

  export type RoleUncheckedCreateInput = {
    Role_ID: number
    Role_Name: string
    Permissions?: string | null
    Created_At?: Date | string
    users?: UserUncheckedCreateNestedManyWithoutRoleInput
  }

  export type RoleUpdateInput = {
    Role_ID?: IntFieldUpdateOperationsInput | number
    Role_Name?: StringFieldUpdateOperationsInput | string
    Permissions?: NullableStringFieldUpdateOperationsInput | string | null
    Created_At?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: UserUpdateManyWithoutRoleNestedInput
  }

  export type RoleUncheckedUpdateInput = {
    Role_ID?: IntFieldUpdateOperationsInput | number
    Role_Name?: StringFieldUpdateOperationsInput | string
    Permissions?: NullableStringFieldUpdateOperationsInput | string | null
    Created_At?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: UserUncheckedUpdateManyWithoutRoleNestedInput
  }

  export type RoleCreateManyInput = {
    Role_ID: number
    Role_Name: string
    Permissions?: string | null
    Created_At?: Date | string
  }

  export type RoleUpdateManyMutationInput = {
    Role_ID?: IntFieldUpdateOperationsInput | number
    Role_Name?: StringFieldUpdateOperationsInput | string
    Permissions?: NullableStringFieldUpdateOperationsInput | string | null
    Created_At?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RoleUncheckedUpdateManyInput = {
    Role_ID?: IntFieldUpdateOperationsInput | number
    Role_Name?: StringFieldUpdateOperationsInput | string
    Permissions?: NullableStringFieldUpdateOperationsInput | string | null
    Created_At?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateInput = {
    User_ID: number
    Full_Name: string
    Email: string
    Password_Hash: string
    role: RoleCreateNestedOneWithoutUsersInput
    qc_inspections?: QC_InspectionCreateNestedManyWithoutInspectorInput
  }

  export type UserUncheckedCreateInput = {
    User_ID: number
    Full_Name: string
    Role_ID: number
    Email: string
    Password_Hash: string
    qc_inspections?: QC_InspectionUncheckedCreateNestedManyWithoutInspectorInput
  }

  export type UserUpdateInput = {
    User_ID?: IntFieldUpdateOperationsInput | number
    Full_Name?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Password_Hash?: StringFieldUpdateOperationsInput | string
    role?: RoleUpdateOneRequiredWithoutUsersNestedInput
    qc_inspections?: QC_InspectionUpdateManyWithoutInspectorNestedInput
  }

  export type UserUncheckedUpdateInput = {
    User_ID?: IntFieldUpdateOperationsInput | number
    Full_Name?: StringFieldUpdateOperationsInput | string
    Role_ID?: IntFieldUpdateOperationsInput | number
    Email?: StringFieldUpdateOperationsInput | string
    Password_Hash?: StringFieldUpdateOperationsInput | string
    qc_inspections?: QC_InspectionUncheckedUpdateManyWithoutInspectorNestedInput
  }

  export type UserCreateManyInput = {
    User_ID: number
    Full_Name: string
    Role_ID: number
    Email: string
    Password_Hash: string
  }

  export type UserUpdateManyMutationInput = {
    User_ID?: IntFieldUpdateOperationsInput | number
    Full_Name?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Password_Hash?: StringFieldUpdateOperationsInput | string
  }

  export type UserUncheckedUpdateManyInput = {
    User_ID?: IntFieldUpdateOperationsInput | number
    Full_Name?: StringFieldUpdateOperationsInput | string
    Role_ID?: IntFieldUpdateOperationsInput | number
    Email?: StringFieldUpdateOperationsInput | string
    Password_Hash?: StringFieldUpdateOperationsInput | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type BatchListRelationFilter = {
    every?: BatchWhereInput
    some?: BatchWhereInput
    none?: BatchWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type BatchOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SupplierOrderByRelevanceInput = {
    fields: SupplierOrderByRelevanceFieldEnum | SupplierOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type SupplierCountOrderByAggregateInput = {
    Supplier_ID?: SortOrder
    Supplier_Name?: SortOrder
    Address?: SortOrder
    Phone?: SortOrder
    Status?: SortOrder
  }

  export type SupplierAvgOrderByAggregateInput = {
    Supplier_ID?: SortOrder
  }

  export type SupplierMaxOrderByAggregateInput = {
    Supplier_ID?: SortOrder
    Supplier_Name?: SortOrder
    Address?: SortOrder
    Phone?: SortOrder
    Status?: SortOrder
  }

  export type SupplierMinOrderByAggregateInput = {
    Supplier_ID?: SortOrder
    Supplier_Name?: SortOrder
    Address?: SortOrder
    Phone?: SortOrder
    Status?: SortOrder
  }

  export type SupplierSumOrderByAggregateInput = {
    Supplier_ID?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type Order_ItemListRelationFilter = {
    every?: Order_ItemWhereInput
    some?: Order_ItemWhereInput
    none?: Order_ItemWhereInput
  }

  export type Order_ItemOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProductOrderByRelevanceInput = {
    fields: ProductOrderByRelevanceFieldEnum | ProductOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type ProductCountOrderByAggregateInput = {
    Product_ID?: SortOrder
    Species?: SortOrder
    Category?: SortOrder
    Description?: SortOrder
  }

  export type ProductAvgOrderByAggregateInput = {
    Product_ID?: SortOrder
  }

  export type ProductMaxOrderByAggregateInput = {
    Product_ID?: SortOrder
    Species?: SortOrder
    Category?: SortOrder
    Description?: SortOrder
  }

  export type ProductMinOrderByAggregateInput = {
    Product_ID?: SortOrder
    Species?: SortOrder
    Category?: SortOrder
    Description?: SortOrder
  }

  export type ProductSumOrderByAggregateInput = {
    Product_ID?: SortOrder
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type SupplierScalarRelationFilter = {
    is?: SupplierWhereInput
    isNot?: SupplierWhereInput
  }

  export type ProductScalarRelationFilter = {
    is?: ProductWhereInput
    isNot?: ProductWhereInput
  }

  export type QC_InspectionListRelationFilter = {
    every?: QC_InspectionWhereInput
    some?: QC_InspectionWhereInput
    none?: QC_InspectionWhereInput
  }

  export type InventoryNullableScalarRelationFilter = {
    is?: InventoryWhereInput | null
    isNot?: InventoryWhereInput | null
  }

  export type QC_InspectionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type BatchOrderByRelevanceInput = {
    fields: BatchOrderByRelevanceFieldEnum | BatchOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type BatchCountOrderByAggregateInput = {
    Batch_ID?: SortOrder
    Supplier_ID?: SortOrder
    Product_ID?: SortOrder
    Date_Received?: SortOrder
    Weight?: SortOrder
    Status?: SortOrder
  }

  export type BatchAvgOrderByAggregateInput = {
    Batch_ID?: SortOrder
    Supplier_ID?: SortOrder
    Product_ID?: SortOrder
    Weight?: SortOrder
  }

  export type BatchMaxOrderByAggregateInput = {
    Batch_ID?: SortOrder
    Supplier_ID?: SortOrder
    Product_ID?: SortOrder
    Date_Received?: SortOrder
    Weight?: SortOrder
    Status?: SortOrder
  }

  export type BatchMinOrderByAggregateInput = {
    Batch_ID?: SortOrder
    Supplier_ID?: SortOrder
    Product_ID?: SortOrder
    Date_Received?: SortOrder
    Weight?: SortOrder
    Status?: SortOrder
  }

  export type BatchSumOrderByAggregateInput = {
    Batch_ID?: SortOrder
    Supplier_ID?: SortOrder
    Product_ID?: SortOrder
    Weight?: SortOrder
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type BatchScalarRelationFilter = {
    is?: BatchWhereInput
    isNot?: BatchWhereInput
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type QC_InspectionOrderByRelevanceInput = {
    fields: QC_InspectionOrderByRelevanceFieldEnum | QC_InspectionOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type QC_InspectionCountOrderByAggregateInput = {
    QC_ID?: SortOrder
    Batch_ID?: SortOrder
    Inspector_ID?: SortOrder
    Moisture?: SortOrder
    Temperature?: SortOrder
    Grade?: SortOrder
    Result?: SortOrder
    Inspection_Date?: SortOrder
  }

  export type QC_InspectionAvgOrderByAggregateInput = {
    QC_ID?: SortOrder
    Batch_ID?: SortOrder
    Inspector_ID?: SortOrder
    Moisture?: SortOrder
    Temperature?: SortOrder
  }

  export type QC_InspectionMaxOrderByAggregateInput = {
    QC_ID?: SortOrder
    Batch_ID?: SortOrder
    Inspector_ID?: SortOrder
    Moisture?: SortOrder
    Temperature?: SortOrder
    Grade?: SortOrder
    Result?: SortOrder
    Inspection_Date?: SortOrder
  }

  export type QC_InspectionMinOrderByAggregateInput = {
    QC_ID?: SortOrder
    Batch_ID?: SortOrder
    Inspector_ID?: SortOrder
    Moisture?: SortOrder
    Temperature?: SortOrder
    Grade?: SortOrder
    Result?: SortOrder
    Inspection_Date?: SortOrder
  }

  export type QC_InspectionSumOrderByAggregateInput = {
    QC_ID?: SortOrder
    Batch_ID?: SortOrder
    Inspector_ID?: SortOrder
    Moisture?: SortOrder
    Temperature?: SortOrder
  }

  export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type Storage_LocationNullableScalarRelationFilter = {
    is?: Storage_LocationWhereInput | null
    isNot?: Storage_LocationWhereInput | null
  }

  export type InventoryCountOrderByAggregateInput = {
    Batch_ID?: SortOrder
    Available_Quantity?: SortOrder
    Location_ID?: SortOrder
  }

  export type InventoryAvgOrderByAggregateInput = {
    Batch_ID?: SortOrder
    Available_Quantity?: SortOrder
    Location_ID?: SortOrder
  }

  export type InventoryMaxOrderByAggregateInput = {
    Batch_ID?: SortOrder
    Available_Quantity?: SortOrder
    Location_ID?: SortOrder
  }

  export type InventoryMinOrderByAggregateInput = {
    Batch_ID?: SortOrder
    Available_Quantity?: SortOrder
    Location_ID?: SortOrder
  }

  export type InventorySumOrderByAggregateInput = {
    Batch_ID?: SortOrder
    Available_Quantity?: SortOrder
    Location_ID?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type InventoryListRelationFilter = {
    every?: InventoryWhereInput
    some?: InventoryWhereInput
    none?: InventoryWhereInput
  }

  export type InventoryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type Storage_LocationOrderByRelevanceInput = {
    fields: Storage_LocationOrderByRelevanceFieldEnum | Storage_LocationOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type Storage_LocationCountOrderByAggregateInput = {
    Location_ID?: SortOrder
    Location_Name?: SortOrder
    Capacity?: SortOrder
  }

  export type Storage_LocationAvgOrderByAggregateInput = {
    Location_ID?: SortOrder
    Capacity?: SortOrder
  }

  export type Storage_LocationMaxOrderByAggregateInput = {
    Location_ID?: SortOrder
    Location_Name?: SortOrder
    Capacity?: SortOrder
  }

  export type Storage_LocationMinOrderByAggregateInput = {
    Location_ID?: SortOrder
    Location_Name?: SortOrder
    Capacity?: SortOrder
  }

  export type Storage_LocationSumOrderByAggregateInput = {
    Location_ID?: SortOrder
    Capacity?: SortOrder
  }

  export type Export_OrderListRelationFilter = {
    every?: Export_OrderWhereInput
    some?: Export_OrderWhereInput
    none?: Export_OrderWhereInput
  }

  export type Export_OrderOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CustomerOrderByRelevanceInput = {
    fields: CustomerOrderByRelevanceFieldEnum | CustomerOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type CustomerCountOrderByAggregateInput = {
    Customer_ID?: SortOrder
    Customer_Name?: SortOrder
    Country?: SortOrder
    Contact_Info?: SortOrder
  }

  export type CustomerAvgOrderByAggregateInput = {
    Customer_ID?: SortOrder
  }

  export type CustomerMaxOrderByAggregateInput = {
    Customer_ID?: SortOrder
    Customer_Name?: SortOrder
    Country?: SortOrder
    Contact_Info?: SortOrder
  }

  export type CustomerMinOrderByAggregateInput = {
    Customer_ID?: SortOrder
    Customer_Name?: SortOrder
    Country?: SortOrder
    Contact_Info?: SortOrder
  }

  export type CustomerSumOrderByAggregateInput = {
    Customer_ID?: SortOrder
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type CustomerScalarRelationFilter = {
    is?: CustomerWhereInput
    isNot?: CustomerWhereInput
  }

  export type ShipmentListRelationFilter = {
    every?: ShipmentWhereInput
    some?: ShipmentWhereInput
    none?: ShipmentWhereInput
  }

  export type ShipmentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type Export_OrderOrderByRelevanceInput = {
    fields: Export_OrderOrderByRelevanceFieldEnum | Export_OrderOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type Export_OrderCountOrderByAggregateInput = {
    Order_ID?: SortOrder
    Customer_ID?: SortOrder
    Order_Date?: SortOrder
    Shipping_Date?: SortOrder
    Status?: SortOrder
  }

  export type Export_OrderAvgOrderByAggregateInput = {
    Order_ID?: SortOrder
    Customer_ID?: SortOrder
  }

  export type Export_OrderMaxOrderByAggregateInput = {
    Order_ID?: SortOrder
    Customer_ID?: SortOrder
    Order_Date?: SortOrder
    Shipping_Date?: SortOrder
    Status?: SortOrder
  }

  export type Export_OrderMinOrderByAggregateInput = {
    Order_ID?: SortOrder
    Customer_ID?: SortOrder
    Order_Date?: SortOrder
    Shipping_Date?: SortOrder
    Status?: SortOrder
  }

  export type Export_OrderSumOrderByAggregateInput = {
    Order_ID?: SortOrder
    Customer_ID?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type Export_OrderScalarRelationFilter = {
    is?: Export_OrderWhereInput
    isNot?: Export_OrderWhereInput
  }

  export type Order_ItemOrder_IDProduct_IDCompoundUniqueInput = {
    Order_ID: number
    Product_ID: number
  }

  export type Order_ItemCountOrderByAggregateInput = {
    Order_ID?: SortOrder
    Product_ID?: SortOrder
    Quantity?: SortOrder
    Price?: SortOrder
  }

  export type Order_ItemAvgOrderByAggregateInput = {
    Order_ID?: SortOrder
    Product_ID?: SortOrder
    Quantity?: SortOrder
    Price?: SortOrder
  }

  export type Order_ItemMaxOrderByAggregateInput = {
    Order_ID?: SortOrder
    Product_ID?: SortOrder
    Quantity?: SortOrder
    Price?: SortOrder
  }

  export type Order_ItemMinOrderByAggregateInput = {
    Order_ID?: SortOrder
    Product_ID?: SortOrder
    Quantity?: SortOrder
    Price?: SortOrder
  }

  export type Order_ItemSumOrderByAggregateInput = {
    Order_ID?: SortOrder
    Product_ID?: SortOrder
    Quantity?: SortOrder
    Price?: SortOrder
  }

  export type Export_DocumentListRelationFilter = {
    every?: Export_DocumentWhereInput
    some?: Export_DocumentWhereInput
    none?: Export_DocumentWhereInput
  }

  export type Export_DocumentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ShipmentOrderByRelevanceInput = {
    fields: ShipmentOrderByRelevanceFieldEnum | ShipmentOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type ShipmentCountOrderByAggregateInput = {
    Shipment_ID?: SortOrder
    Order_ID?: SortOrder
    Shipment_Date?: SortOrder
    Carrier?: SortOrder
    Vehicle_Number?: SortOrder
  }

  export type ShipmentAvgOrderByAggregateInput = {
    Shipment_ID?: SortOrder
    Order_ID?: SortOrder
  }

  export type ShipmentMaxOrderByAggregateInput = {
    Shipment_ID?: SortOrder
    Order_ID?: SortOrder
    Shipment_Date?: SortOrder
    Carrier?: SortOrder
    Vehicle_Number?: SortOrder
  }

  export type ShipmentMinOrderByAggregateInput = {
    Shipment_ID?: SortOrder
    Order_ID?: SortOrder
    Shipment_Date?: SortOrder
    Carrier?: SortOrder
    Vehicle_Number?: SortOrder
  }

  export type ShipmentSumOrderByAggregateInput = {
    Shipment_ID?: SortOrder
    Order_ID?: SortOrder
  }

  export type ShipmentScalarRelationFilter = {
    is?: ShipmentWhereInput
    isNot?: ShipmentWhereInput
  }

  export type Export_DocumentOrderByRelevanceInput = {
    fields: Export_DocumentOrderByRelevanceFieldEnum | Export_DocumentOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type Export_DocumentCountOrderByAggregateInput = {
    Document_ID?: SortOrder
    Shipment_ID?: SortOrder
    Document_Type?: SortOrder
    File_Path?: SortOrder
    Generated_Date?: SortOrder
  }

  export type Export_DocumentAvgOrderByAggregateInput = {
    Document_ID?: SortOrder
    Shipment_ID?: SortOrder
  }

  export type Export_DocumentMaxOrderByAggregateInput = {
    Document_ID?: SortOrder
    Shipment_ID?: SortOrder
    Document_Type?: SortOrder
    File_Path?: SortOrder
    Generated_Date?: SortOrder
  }

  export type Export_DocumentMinOrderByAggregateInput = {
    Document_ID?: SortOrder
    Shipment_ID?: SortOrder
    Document_Type?: SortOrder
    File_Path?: SortOrder
    Generated_Date?: SortOrder
  }

  export type Export_DocumentSumOrderByAggregateInput = {
    Document_ID?: SortOrder
    Shipment_ID?: SortOrder
  }

  export type UserListRelationFilter = {
    every?: UserWhereInput
    some?: UserWhereInput
    none?: UserWhereInput
  }

  export type UserOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RoleOrderByRelevanceInput = {
    fields: RoleOrderByRelevanceFieldEnum | RoleOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type RoleCountOrderByAggregateInput = {
    Role_ID?: SortOrder
    Role_Name?: SortOrder
    Permissions?: SortOrder
    Created_At?: SortOrder
  }

  export type RoleAvgOrderByAggregateInput = {
    Role_ID?: SortOrder
  }

  export type RoleMaxOrderByAggregateInput = {
    Role_ID?: SortOrder
    Role_Name?: SortOrder
    Permissions?: SortOrder
    Created_At?: SortOrder
  }

  export type RoleMinOrderByAggregateInput = {
    Role_ID?: SortOrder
    Role_Name?: SortOrder
    Permissions?: SortOrder
    Created_At?: SortOrder
  }

  export type RoleSumOrderByAggregateInput = {
    Role_ID?: SortOrder
  }

  export type RoleScalarRelationFilter = {
    is?: RoleWhereInput
    isNot?: RoleWhereInput
  }

  export type UserOrderByRelevanceInput = {
    fields: UserOrderByRelevanceFieldEnum | UserOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type UserCountOrderByAggregateInput = {
    User_ID?: SortOrder
    Full_Name?: SortOrder
    Role_ID?: SortOrder
    Email?: SortOrder
    Password_Hash?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    User_ID?: SortOrder
    Role_ID?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    User_ID?: SortOrder
    Full_Name?: SortOrder
    Role_ID?: SortOrder
    Email?: SortOrder
    Password_Hash?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    User_ID?: SortOrder
    Full_Name?: SortOrder
    Role_ID?: SortOrder
    Email?: SortOrder
    Password_Hash?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    User_ID?: SortOrder
    Role_ID?: SortOrder
  }

  export type BatchCreateNestedManyWithoutSupplierInput = {
    create?: XOR<BatchCreateWithoutSupplierInput, BatchUncheckedCreateWithoutSupplierInput> | BatchCreateWithoutSupplierInput[] | BatchUncheckedCreateWithoutSupplierInput[]
    connectOrCreate?: BatchCreateOrConnectWithoutSupplierInput | BatchCreateOrConnectWithoutSupplierInput[]
    createMany?: BatchCreateManySupplierInputEnvelope
    connect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
  }

  export type BatchUncheckedCreateNestedManyWithoutSupplierInput = {
    create?: XOR<BatchCreateWithoutSupplierInput, BatchUncheckedCreateWithoutSupplierInput> | BatchCreateWithoutSupplierInput[] | BatchUncheckedCreateWithoutSupplierInput[]
    connectOrCreate?: BatchCreateOrConnectWithoutSupplierInput | BatchCreateOrConnectWithoutSupplierInput[]
    createMany?: BatchCreateManySupplierInputEnvelope
    connect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type BatchUpdateManyWithoutSupplierNestedInput = {
    create?: XOR<BatchCreateWithoutSupplierInput, BatchUncheckedCreateWithoutSupplierInput> | BatchCreateWithoutSupplierInput[] | BatchUncheckedCreateWithoutSupplierInput[]
    connectOrCreate?: BatchCreateOrConnectWithoutSupplierInput | BatchCreateOrConnectWithoutSupplierInput[]
    upsert?: BatchUpsertWithWhereUniqueWithoutSupplierInput | BatchUpsertWithWhereUniqueWithoutSupplierInput[]
    createMany?: BatchCreateManySupplierInputEnvelope
    set?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    disconnect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    delete?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    connect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    update?: BatchUpdateWithWhereUniqueWithoutSupplierInput | BatchUpdateWithWhereUniqueWithoutSupplierInput[]
    updateMany?: BatchUpdateManyWithWhereWithoutSupplierInput | BatchUpdateManyWithWhereWithoutSupplierInput[]
    deleteMany?: BatchScalarWhereInput | BatchScalarWhereInput[]
  }

  export type BatchUncheckedUpdateManyWithoutSupplierNestedInput = {
    create?: XOR<BatchCreateWithoutSupplierInput, BatchUncheckedCreateWithoutSupplierInput> | BatchCreateWithoutSupplierInput[] | BatchUncheckedCreateWithoutSupplierInput[]
    connectOrCreate?: BatchCreateOrConnectWithoutSupplierInput | BatchCreateOrConnectWithoutSupplierInput[]
    upsert?: BatchUpsertWithWhereUniqueWithoutSupplierInput | BatchUpsertWithWhereUniqueWithoutSupplierInput[]
    createMany?: BatchCreateManySupplierInputEnvelope
    set?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    disconnect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    delete?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    connect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    update?: BatchUpdateWithWhereUniqueWithoutSupplierInput | BatchUpdateWithWhereUniqueWithoutSupplierInput[]
    updateMany?: BatchUpdateManyWithWhereWithoutSupplierInput | BatchUpdateManyWithWhereWithoutSupplierInput[]
    deleteMany?: BatchScalarWhereInput | BatchScalarWhereInput[]
  }

  export type BatchCreateNestedManyWithoutProductInput = {
    create?: XOR<BatchCreateWithoutProductInput, BatchUncheckedCreateWithoutProductInput> | BatchCreateWithoutProductInput[] | BatchUncheckedCreateWithoutProductInput[]
    connectOrCreate?: BatchCreateOrConnectWithoutProductInput | BatchCreateOrConnectWithoutProductInput[]
    createMany?: BatchCreateManyProductInputEnvelope
    connect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
  }

  export type Order_ItemCreateNestedManyWithoutProductInput = {
    create?: XOR<Order_ItemCreateWithoutProductInput, Order_ItemUncheckedCreateWithoutProductInput> | Order_ItemCreateWithoutProductInput[] | Order_ItemUncheckedCreateWithoutProductInput[]
    connectOrCreate?: Order_ItemCreateOrConnectWithoutProductInput | Order_ItemCreateOrConnectWithoutProductInput[]
    createMany?: Order_ItemCreateManyProductInputEnvelope
    connect?: Order_ItemWhereUniqueInput | Order_ItemWhereUniqueInput[]
  }

  export type BatchUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<BatchCreateWithoutProductInput, BatchUncheckedCreateWithoutProductInput> | BatchCreateWithoutProductInput[] | BatchUncheckedCreateWithoutProductInput[]
    connectOrCreate?: BatchCreateOrConnectWithoutProductInput | BatchCreateOrConnectWithoutProductInput[]
    createMany?: BatchCreateManyProductInputEnvelope
    connect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
  }

  export type Order_ItemUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<Order_ItemCreateWithoutProductInput, Order_ItemUncheckedCreateWithoutProductInput> | Order_ItemCreateWithoutProductInput[] | Order_ItemUncheckedCreateWithoutProductInput[]
    connectOrCreate?: Order_ItemCreateOrConnectWithoutProductInput | Order_ItemCreateOrConnectWithoutProductInput[]
    createMany?: Order_ItemCreateManyProductInputEnvelope
    connect?: Order_ItemWhereUniqueInput | Order_ItemWhereUniqueInput[]
  }

  export type BatchUpdateManyWithoutProductNestedInput = {
    create?: XOR<BatchCreateWithoutProductInput, BatchUncheckedCreateWithoutProductInput> | BatchCreateWithoutProductInput[] | BatchUncheckedCreateWithoutProductInput[]
    connectOrCreate?: BatchCreateOrConnectWithoutProductInput | BatchCreateOrConnectWithoutProductInput[]
    upsert?: BatchUpsertWithWhereUniqueWithoutProductInput | BatchUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: BatchCreateManyProductInputEnvelope
    set?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    disconnect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    delete?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    connect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    update?: BatchUpdateWithWhereUniqueWithoutProductInput | BatchUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: BatchUpdateManyWithWhereWithoutProductInput | BatchUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: BatchScalarWhereInput | BatchScalarWhereInput[]
  }

  export type Order_ItemUpdateManyWithoutProductNestedInput = {
    create?: XOR<Order_ItemCreateWithoutProductInput, Order_ItemUncheckedCreateWithoutProductInput> | Order_ItemCreateWithoutProductInput[] | Order_ItemUncheckedCreateWithoutProductInput[]
    connectOrCreate?: Order_ItemCreateOrConnectWithoutProductInput | Order_ItemCreateOrConnectWithoutProductInput[]
    upsert?: Order_ItemUpsertWithWhereUniqueWithoutProductInput | Order_ItemUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: Order_ItemCreateManyProductInputEnvelope
    set?: Order_ItemWhereUniqueInput | Order_ItemWhereUniqueInput[]
    disconnect?: Order_ItemWhereUniqueInput | Order_ItemWhereUniqueInput[]
    delete?: Order_ItemWhereUniqueInput | Order_ItemWhereUniqueInput[]
    connect?: Order_ItemWhereUniqueInput | Order_ItemWhereUniqueInput[]
    update?: Order_ItemUpdateWithWhereUniqueWithoutProductInput | Order_ItemUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: Order_ItemUpdateManyWithWhereWithoutProductInput | Order_ItemUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: Order_ItemScalarWhereInput | Order_ItemScalarWhereInput[]
  }

  export type BatchUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<BatchCreateWithoutProductInput, BatchUncheckedCreateWithoutProductInput> | BatchCreateWithoutProductInput[] | BatchUncheckedCreateWithoutProductInput[]
    connectOrCreate?: BatchCreateOrConnectWithoutProductInput | BatchCreateOrConnectWithoutProductInput[]
    upsert?: BatchUpsertWithWhereUniqueWithoutProductInput | BatchUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: BatchCreateManyProductInputEnvelope
    set?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    disconnect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    delete?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    connect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    update?: BatchUpdateWithWhereUniqueWithoutProductInput | BatchUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: BatchUpdateManyWithWhereWithoutProductInput | BatchUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: BatchScalarWhereInput | BatchScalarWhereInput[]
  }

  export type Order_ItemUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<Order_ItemCreateWithoutProductInput, Order_ItemUncheckedCreateWithoutProductInput> | Order_ItemCreateWithoutProductInput[] | Order_ItemUncheckedCreateWithoutProductInput[]
    connectOrCreate?: Order_ItemCreateOrConnectWithoutProductInput | Order_ItemCreateOrConnectWithoutProductInput[]
    upsert?: Order_ItemUpsertWithWhereUniqueWithoutProductInput | Order_ItemUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: Order_ItemCreateManyProductInputEnvelope
    set?: Order_ItemWhereUniqueInput | Order_ItemWhereUniqueInput[]
    disconnect?: Order_ItemWhereUniqueInput | Order_ItemWhereUniqueInput[]
    delete?: Order_ItemWhereUniqueInput | Order_ItemWhereUniqueInput[]
    connect?: Order_ItemWhereUniqueInput | Order_ItemWhereUniqueInput[]
    update?: Order_ItemUpdateWithWhereUniqueWithoutProductInput | Order_ItemUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: Order_ItemUpdateManyWithWhereWithoutProductInput | Order_ItemUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: Order_ItemScalarWhereInput | Order_ItemScalarWhereInput[]
  }

  export type SupplierCreateNestedOneWithoutBatchesInput = {
    create?: XOR<SupplierCreateWithoutBatchesInput, SupplierUncheckedCreateWithoutBatchesInput>
    connectOrCreate?: SupplierCreateOrConnectWithoutBatchesInput
    connect?: SupplierWhereUniqueInput
  }

  export type ProductCreateNestedOneWithoutBatchesInput = {
    create?: XOR<ProductCreateWithoutBatchesInput, ProductUncheckedCreateWithoutBatchesInput>
    connectOrCreate?: ProductCreateOrConnectWithoutBatchesInput
    connect?: ProductWhereUniqueInput
  }

  export type QC_InspectionCreateNestedManyWithoutBatchInput = {
    create?: XOR<QC_InspectionCreateWithoutBatchInput, QC_InspectionUncheckedCreateWithoutBatchInput> | QC_InspectionCreateWithoutBatchInput[] | QC_InspectionUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: QC_InspectionCreateOrConnectWithoutBatchInput | QC_InspectionCreateOrConnectWithoutBatchInput[]
    createMany?: QC_InspectionCreateManyBatchInputEnvelope
    connect?: QC_InspectionWhereUniqueInput | QC_InspectionWhereUniqueInput[]
  }

  export type InventoryCreateNestedOneWithoutBatchInput = {
    create?: XOR<InventoryCreateWithoutBatchInput, InventoryUncheckedCreateWithoutBatchInput>
    connectOrCreate?: InventoryCreateOrConnectWithoutBatchInput
    connect?: InventoryWhereUniqueInput
  }

  export type QC_InspectionUncheckedCreateNestedManyWithoutBatchInput = {
    create?: XOR<QC_InspectionCreateWithoutBatchInput, QC_InspectionUncheckedCreateWithoutBatchInput> | QC_InspectionCreateWithoutBatchInput[] | QC_InspectionUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: QC_InspectionCreateOrConnectWithoutBatchInput | QC_InspectionCreateOrConnectWithoutBatchInput[]
    createMany?: QC_InspectionCreateManyBatchInputEnvelope
    connect?: QC_InspectionWhereUniqueInput | QC_InspectionWhereUniqueInput[]
  }

  export type InventoryUncheckedCreateNestedOneWithoutBatchInput = {
    create?: XOR<InventoryCreateWithoutBatchInput, InventoryUncheckedCreateWithoutBatchInput>
    connectOrCreate?: InventoryCreateOrConnectWithoutBatchInput
    connect?: InventoryWhereUniqueInput
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type SupplierUpdateOneRequiredWithoutBatchesNestedInput = {
    create?: XOR<SupplierCreateWithoutBatchesInput, SupplierUncheckedCreateWithoutBatchesInput>
    connectOrCreate?: SupplierCreateOrConnectWithoutBatchesInput
    upsert?: SupplierUpsertWithoutBatchesInput
    connect?: SupplierWhereUniqueInput
    update?: XOR<XOR<SupplierUpdateToOneWithWhereWithoutBatchesInput, SupplierUpdateWithoutBatchesInput>, SupplierUncheckedUpdateWithoutBatchesInput>
  }

  export type ProductUpdateOneRequiredWithoutBatchesNestedInput = {
    create?: XOR<ProductCreateWithoutBatchesInput, ProductUncheckedCreateWithoutBatchesInput>
    connectOrCreate?: ProductCreateOrConnectWithoutBatchesInput
    upsert?: ProductUpsertWithoutBatchesInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutBatchesInput, ProductUpdateWithoutBatchesInput>, ProductUncheckedUpdateWithoutBatchesInput>
  }

  export type QC_InspectionUpdateManyWithoutBatchNestedInput = {
    create?: XOR<QC_InspectionCreateWithoutBatchInput, QC_InspectionUncheckedCreateWithoutBatchInput> | QC_InspectionCreateWithoutBatchInput[] | QC_InspectionUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: QC_InspectionCreateOrConnectWithoutBatchInput | QC_InspectionCreateOrConnectWithoutBatchInput[]
    upsert?: QC_InspectionUpsertWithWhereUniqueWithoutBatchInput | QC_InspectionUpsertWithWhereUniqueWithoutBatchInput[]
    createMany?: QC_InspectionCreateManyBatchInputEnvelope
    set?: QC_InspectionWhereUniqueInput | QC_InspectionWhereUniqueInput[]
    disconnect?: QC_InspectionWhereUniqueInput | QC_InspectionWhereUniqueInput[]
    delete?: QC_InspectionWhereUniqueInput | QC_InspectionWhereUniqueInput[]
    connect?: QC_InspectionWhereUniqueInput | QC_InspectionWhereUniqueInput[]
    update?: QC_InspectionUpdateWithWhereUniqueWithoutBatchInput | QC_InspectionUpdateWithWhereUniqueWithoutBatchInput[]
    updateMany?: QC_InspectionUpdateManyWithWhereWithoutBatchInput | QC_InspectionUpdateManyWithWhereWithoutBatchInput[]
    deleteMany?: QC_InspectionScalarWhereInput | QC_InspectionScalarWhereInput[]
  }

  export type InventoryUpdateOneWithoutBatchNestedInput = {
    create?: XOR<InventoryCreateWithoutBatchInput, InventoryUncheckedCreateWithoutBatchInput>
    connectOrCreate?: InventoryCreateOrConnectWithoutBatchInput
    upsert?: InventoryUpsertWithoutBatchInput
    disconnect?: InventoryWhereInput | boolean
    delete?: InventoryWhereInput | boolean
    connect?: InventoryWhereUniqueInput
    update?: XOR<XOR<InventoryUpdateToOneWithWhereWithoutBatchInput, InventoryUpdateWithoutBatchInput>, InventoryUncheckedUpdateWithoutBatchInput>
  }

  export type QC_InspectionUncheckedUpdateManyWithoutBatchNestedInput = {
    create?: XOR<QC_InspectionCreateWithoutBatchInput, QC_InspectionUncheckedCreateWithoutBatchInput> | QC_InspectionCreateWithoutBatchInput[] | QC_InspectionUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: QC_InspectionCreateOrConnectWithoutBatchInput | QC_InspectionCreateOrConnectWithoutBatchInput[]
    upsert?: QC_InspectionUpsertWithWhereUniqueWithoutBatchInput | QC_InspectionUpsertWithWhereUniqueWithoutBatchInput[]
    createMany?: QC_InspectionCreateManyBatchInputEnvelope
    set?: QC_InspectionWhereUniqueInput | QC_InspectionWhereUniqueInput[]
    disconnect?: QC_InspectionWhereUniqueInput | QC_InspectionWhereUniqueInput[]
    delete?: QC_InspectionWhereUniqueInput | QC_InspectionWhereUniqueInput[]
    connect?: QC_InspectionWhereUniqueInput | QC_InspectionWhereUniqueInput[]
    update?: QC_InspectionUpdateWithWhereUniqueWithoutBatchInput | QC_InspectionUpdateWithWhereUniqueWithoutBatchInput[]
    updateMany?: QC_InspectionUpdateManyWithWhereWithoutBatchInput | QC_InspectionUpdateManyWithWhereWithoutBatchInput[]
    deleteMany?: QC_InspectionScalarWhereInput | QC_InspectionScalarWhereInput[]
  }

  export type InventoryUncheckedUpdateOneWithoutBatchNestedInput = {
    create?: XOR<InventoryCreateWithoutBatchInput, InventoryUncheckedCreateWithoutBatchInput>
    connectOrCreate?: InventoryCreateOrConnectWithoutBatchInput
    upsert?: InventoryUpsertWithoutBatchInput
    disconnect?: InventoryWhereInput | boolean
    delete?: InventoryWhereInput | boolean
    connect?: InventoryWhereUniqueInput
    update?: XOR<XOR<InventoryUpdateToOneWithWhereWithoutBatchInput, InventoryUpdateWithoutBatchInput>, InventoryUncheckedUpdateWithoutBatchInput>
  }

  export type BatchCreateNestedOneWithoutQc_inspectionsInput = {
    create?: XOR<BatchCreateWithoutQc_inspectionsInput, BatchUncheckedCreateWithoutQc_inspectionsInput>
    connectOrCreate?: BatchCreateOrConnectWithoutQc_inspectionsInput
    connect?: BatchWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutQc_inspectionsInput = {
    create?: XOR<UserCreateWithoutQc_inspectionsInput, UserUncheckedCreateWithoutQc_inspectionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutQc_inspectionsInput
    connect?: UserWhereUniqueInput
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type BatchUpdateOneRequiredWithoutQc_inspectionsNestedInput = {
    create?: XOR<BatchCreateWithoutQc_inspectionsInput, BatchUncheckedCreateWithoutQc_inspectionsInput>
    connectOrCreate?: BatchCreateOrConnectWithoutQc_inspectionsInput
    upsert?: BatchUpsertWithoutQc_inspectionsInput
    connect?: BatchWhereUniqueInput
    update?: XOR<XOR<BatchUpdateToOneWithWhereWithoutQc_inspectionsInput, BatchUpdateWithoutQc_inspectionsInput>, BatchUncheckedUpdateWithoutQc_inspectionsInput>
  }

  export type UserUpdateOneRequiredWithoutQc_inspectionsNestedInput = {
    create?: XOR<UserCreateWithoutQc_inspectionsInput, UserUncheckedCreateWithoutQc_inspectionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutQc_inspectionsInput
    upsert?: UserUpsertWithoutQc_inspectionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutQc_inspectionsInput, UserUpdateWithoutQc_inspectionsInput>, UserUncheckedUpdateWithoutQc_inspectionsInput>
  }

  export type BatchCreateNestedOneWithoutInventoryInput = {
    create?: XOR<BatchCreateWithoutInventoryInput, BatchUncheckedCreateWithoutInventoryInput>
    connectOrCreate?: BatchCreateOrConnectWithoutInventoryInput
    connect?: BatchWhereUniqueInput
  }

  export type Storage_LocationCreateNestedOneWithoutInventoriesInput = {
    create?: XOR<Storage_LocationCreateWithoutInventoriesInput, Storage_LocationUncheckedCreateWithoutInventoriesInput>
    connectOrCreate?: Storage_LocationCreateOrConnectWithoutInventoriesInput
    connect?: Storage_LocationWhereUniqueInput
  }

  export type BatchUpdateOneRequiredWithoutInventoryNestedInput = {
    create?: XOR<BatchCreateWithoutInventoryInput, BatchUncheckedCreateWithoutInventoryInput>
    connectOrCreate?: BatchCreateOrConnectWithoutInventoryInput
    upsert?: BatchUpsertWithoutInventoryInput
    connect?: BatchWhereUniqueInput
    update?: XOR<XOR<BatchUpdateToOneWithWhereWithoutInventoryInput, BatchUpdateWithoutInventoryInput>, BatchUncheckedUpdateWithoutInventoryInput>
  }

  export type Storage_LocationUpdateOneWithoutInventoriesNestedInput = {
    create?: XOR<Storage_LocationCreateWithoutInventoriesInput, Storage_LocationUncheckedCreateWithoutInventoriesInput>
    connectOrCreate?: Storage_LocationCreateOrConnectWithoutInventoriesInput
    upsert?: Storage_LocationUpsertWithoutInventoriesInput
    disconnect?: Storage_LocationWhereInput | boolean
    delete?: Storage_LocationWhereInput | boolean
    connect?: Storage_LocationWhereUniqueInput
    update?: XOR<XOR<Storage_LocationUpdateToOneWithWhereWithoutInventoriesInput, Storage_LocationUpdateWithoutInventoriesInput>, Storage_LocationUncheckedUpdateWithoutInventoriesInput>
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type InventoryCreateNestedManyWithoutLocationInput = {
    create?: XOR<InventoryCreateWithoutLocationInput, InventoryUncheckedCreateWithoutLocationInput> | InventoryCreateWithoutLocationInput[] | InventoryUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: InventoryCreateOrConnectWithoutLocationInput | InventoryCreateOrConnectWithoutLocationInput[]
    createMany?: InventoryCreateManyLocationInputEnvelope
    connect?: InventoryWhereUniqueInput | InventoryWhereUniqueInput[]
  }

  export type InventoryUncheckedCreateNestedManyWithoutLocationInput = {
    create?: XOR<InventoryCreateWithoutLocationInput, InventoryUncheckedCreateWithoutLocationInput> | InventoryCreateWithoutLocationInput[] | InventoryUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: InventoryCreateOrConnectWithoutLocationInput | InventoryCreateOrConnectWithoutLocationInput[]
    createMany?: InventoryCreateManyLocationInputEnvelope
    connect?: InventoryWhereUniqueInput | InventoryWhereUniqueInput[]
  }

  export type InventoryUpdateManyWithoutLocationNestedInput = {
    create?: XOR<InventoryCreateWithoutLocationInput, InventoryUncheckedCreateWithoutLocationInput> | InventoryCreateWithoutLocationInput[] | InventoryUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: InventoryCreateOrConnectWithoutLocationInput | InventoryCreateOrConnectWithoutLocationInput[]
    upsert?: InventoryUpsertWithWhereUniqueWithoutLocationInput | InventoryUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: InventoryCreateManyLocationInputEnvelope
    set?: InventoryWhereUniqueInput | InventoryWhereUniqueInput[]
    disconnect?: InventoryWhereUniqueInput | InventoryWhereUniqueInput[]
    delete?: InventoryWhereUniqueInput | InventoryWhereUniqueInput[]
    connect?: InventoryWhereUniqueInput | InventoryWhereUniqueInput[]
    update?: InventoryUpdateWithWhereUniqueWithoutLocationInput | InventoryUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: InventoryUpdateManyWithWhereWithoutLocationInput | InventoryUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: InventoryScalarWhereInput | InventoryScalarWhereInput[]
  }

  export type InventoryUncheckedUpdateManyWithoutLocationNestedInput = {
    create?: XOR<InventoryCreateWithoutLocationInput, InventoryUncheckedCreateWithoutLocationInput> | InventoryCreateWithoutLocationInput[] | InventoryUncheckedCreateWithoutLocationInput[]
    connectOrCreate?: InventoryCreateOrConnectWithoutLocationInput | InventoryCreateOrConnectWithoutLocationInput[]
    upsert?: InventoryUpsertWithWhereUniqueWithoutLocationInput | InventoryUpsertWithWhereUniqueWithoutLocationInput[]
    createMany?: InventoryCreateManyLocationInputEnvelope
    set?: InventoryWhereUniqueInput | InventoryWhereUniqueInput[]
    disconnect?: InventoryWhereUniqueInput | InventoryWhereUniqueInput[]
    delete?: InventoryWhereUniqueInput | InventoryWhereUniqueInput[]
    connect?: InventoryWhereUniqueInput | InventoryWhereUniqueInput[]
    update?: InventoryUpdateWithWhereUniqueWithoutLocationInput | InventoryUpdateWithWhereUniqueWithoutLocationInput[]
    updateMany?: InventoryUpdateManyWithWhereWithoutLocationInput | InventoryUpdateManyWithWhereWithoutLocationInput[]
    deleteMany?: InventoryScalarWhereInput | InventoryScalarWhereInput[]
  }

  export type Export_OrderCreateNestedManyWithoutCustomerInput = {
    create?: XOR<Export_OrderCreateWithoutCustomerInput, Export_OrderUncheckedCreateWithoutCustomerInput> | Export_OrderCreateWithoutCustomerInput[] | Export_OrderUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: Export_OrderCreateOrConnectWithoutCustomerInput | Export_OrderCreateOrConnectWithoutCustomerInput[]
    createMany?: Export_OrderCreateManyCustomerInputEnvelope
    connect?: Export_OrderWhereUniqueInput | Export_OrderWhereUniqueInput[]
  }

  export type Export_OrderUncheckedCreateNestedManyWithoutCustomerInput = {
    create?: XOR<Export_OrderCreateWithoutCustomerInput, Export_OrderUncheckedCreateWithoutCustomerInput> | Export_OrderCreateWithoutCustomerInput[] | Export_OrderUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: Export_OrderCreateOrConnectWithoutCustomerInput | Export_OrderCreateOrConnectWithoutCustomerInput[]
    createMany?: Export_OrderCreateManyCustomerInputEnvelope
    connect?: Export_OrderWhereUniqueInput | Export_OrderWhereUniqueInput[]
  }

  export type Export_OrderUpdateManyWithoutCustomerNestedInput = {
    create?: XOR<Export_OrderCreateWithoutCustomerInput, Export_OrderUncheckedCreateWithoutCustomerInput> | Export_OrderCreateWithoutCustomerInput[] | Export_OrderUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: Export_OrderCreateOrConnectWithoutCustomerInput | Export_OrderCreateOrConnectWithoutCustomerInput[]
    upsert?: Export_OrderUpsertWithWhereUniqueWithoutCustomerInput | Export_OrderUpsertWithWhereUniqueWithoutCustomerInput[]
    createMany?: Export_OrderCreateManyCustomerInputEnvelope
    set?: Export_OrderWhereUniqueInput | Export_OrderWhereUniqueInput[]
    disconnect?: Export_OrderWhereUniqueInput | Export_OrderWhereUniqueInput[]
    delete?: Export_OrderWhereUniqueInput | Export_OrderWhereUniqueInput[]
    connect?: Export_OrderWhereUniqueInput | Export_OrderWhereUniqueInput[]
    update?: Export_OrderUpdateWithWhereUniqueWithoutCustomerInput | Export_OrderUpdateWithWhereUniqueWithoutCustomerInput[]
    updateMany?: Export_OrderUpdateManyWithWhereWithoutCustomerInput | Export_OrderUpdateManyWithWhereWithoutCustomerInput[]
    deleteMany?: Export_OrderScalarWhereInput | Export_OrderScalarWhereInput[]
  }

  export type Export_OrderUncheckedUpdateManyWithoutCustomerNestedInput = {
    create?: XOR<Export_OrderCreateWithoutCustomerInput, Export_OrderUncheckedCreateWithoutCustomerInput> | Export_OrderCreateWithoutCustomerInput[] | Export_OrderUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: Export_OrderCreateOrConnectWithoutCustomerInput | Export_OrderCreateOrConnectWithoutCustomerInput[]
    upsert?: Export_OrderUpsertWithWhereUniqueWithoutCustomerInput | Export_OrderUpsertWithWhereUniqueWithoutCustomerInput[]
    createMany?: Export_OrderCreateManyCustomerInputEnvelope
    set?: Export_OrderWhereUniqueInput | Export_OrderWhereUniqueInput[]
    disconnect?: Export_OrderWhereUniqueInput | Export_OrderWhereUniqueInput[]
    delete?: Export_OrderWhereUniqueInput | Export_OrderWhereUniqueInput[]
    connect?: Export_OrderWhereUniqueInput | Export_OrderWhereUniqueInput[]
    update?: Export_OrderUpdateWithWhereUniqueWithoutCustomerInput | Export_OrderUpdateWithWhereUniqueWithoutCustomerInput[]
    updateMany?: Export_OrderUpdateManyWithWhereWithoutCustomerInput | Export_OrderUpdateManyWithWhereWithoutCustomerInput[]
    deleteMany?: Export_OrderScalarWhereInput | Export_OrderScalarWhereInput[]
  }

  export type CustomerCreateNestedOneWithoutOrdersInput = {
    create?: XOR<CustomerCreateWithoutOrdersInput, CustomerUncheckedCreateWithoutOrdersInput>
    connectOrCreate?: CustomerCreateOrConnectWithoutOrdersInput
    connect?: CustomerWhereUniqueInput
  }

  export type Order_ItemCreateNestedManyWithoutOrderInput = {
    create?: XOR<Order_ItemCreateWithoutOrderInput, Order_ItemUncheckedCreateWithoutOrderInput> | Order_ItemCreateWithoutOrderInput[] | Order_ItemUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: Order_ItemCreateOrConnectWithoutOrderInput | Order_ItemCreateOrConnectWithoutOrderInput[]
    createMany?: Order_ItemCreateManyOrderInputEnvelope
    connect?: Order_ItemWhereUniqueInput | Order_ItemWhereUniqueInput[]
  }

  export type ShipmentCreateNestedManyWithoutOrderInput = {
    create?: XOR<ShipmentCreateWithoutOrderInput, ShipmentUncheckedCreateWithoutOrderInput> | ShipmentCreateWithoutOrderInput[] | ShipmentUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: ShipmentCreateOrConnectWithoutOrderInput | ShipmentCreateOrConnectWithoutOrderInput[]
    createMany?: ShipmentCreateManyOrderInputEnvelope
    connect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
  }

  export type Order_ItemUncheckedCreateNestedManyWithoutOrderInput = {
    create?: XOR<Order_ItemCreateWithoutOrderInput, Order_ItemUncheckedCreateWithoutOrderInput> | Order_ItemCreateWithoutOrderInput[] | Order_ItemUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: Order_ItemCreateOrConnectWithoutOrderInput | Order_ItemCreateOrConnectWithoutOrderInput[]
    createMany?: Order_ItemCreateManyOrderInputEnvelope
    connect?: Order_ItemWhereUniqueInput | Order_ItemWhereUniqueInput[]
  }

  export type ShipmentUncheckedCreateNestedManyWithoutOrderInput = {
    create?: XOR<ShipmentCreateWithoutOrderInput, ShipmentUncheckedCreateWithoutOrderInput> | ShipmentCreateWithoutOrderInput[] | ShipmentUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: ShipmentCreateOrConnectWithoutOrderInput | ShipmentCreateOrConnectWithoutOrderInput[]
    createMany?: ShipmentCreateManyOrderInputEnvelope
    connect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type CustomerUpdateOneRequiredWithoutOrdersNestedInput = {
    create?: XOR<CustomerCreateWithoutOrdersInput, CustomerUncheckedCreateWithoutOrdersInput>
    connectOrCreate?: CustomerCreateOrConnectWithoutOrdersInput
    upsert?: CustomerUpsertWithoutOrdersInput
    connect?: CustomerWhereUniqueInput
    update?: XOR<XOR<CustomerUpdateToOneWithWhereWithoutOrdersInput, CustomerUpdateWithoutOrdersInput>, CustomerUncheckedUpdateWithoutOrdersInput>
  }

  export type Order_ItemUpdateManyWithoutOrderNestedInput = {
    create?: XOR<Order_ItemCreateWithoutOrderInput, Order_ItemUncheckedCreateWithoutOrderInput> | Order_ItemCreateWithoutOrderInput[] | Order_ItemUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: Order_ItemCreateOrConnectWithoutOrderInput | Order_ItemCreateOrConnectWithoutOrderInput[]
    upsert?: Order_ItemUpsertWithWhereUniqueWithoutOrderInput | Order_ItemUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: Order_ItemCreateManyOrderInputEnvelope
    set?: Order_ItemWhereUniqueInput | Order_ItemWhereUniqueInput[]
    disconnect?: Order_ItemWhereUniqueInput | Order_ItemWhereUniqueInput[]
    delete?: Order_ItemWhereUniqueInput | Order_ItemWhereUniqueInput[]
    connect?: Order_ItemWhereUniqueInput | Order_ItemWhereUniqueInput[]
    update?: Order_ItemUpdateWithWhereUniqueWithoutOrderInput | Order_ItemUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: Order_ItemUpdateManyWithWhereWithoutOrderInput | Order_ItemUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: Order_ItemScalarWhereInput | Order_ItemScalarWhereInput[]
  }

  export type ShipmentUpdateManyWithoutOrderNestedInput = {
    create?: XOR<ShipmentCreateWithoutOrderInput, ShipmentUncheckedCreateWithoutOrderInput> | ShipmentCreateWithoutOrderInput[] | ShipmentUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: ShipmentCreateOrConnectWithoutOrderInput | ShipmentCreateOrConnectWithoutOrderInput[]
    upsert?: ShipmentUpsertWithWhereUniqueWithoutOrderInput | ShipmentUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: ShipmentCreateManyOrderInputEnvelope
    set?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    disconnect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    delete?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    connect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    update?: ShipmentUpdateWithWhereUniqueWithoutOrderInput | ShipmentUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: ShipmentUpdateManyWithWhereWithoutOrderInput | ShipmentUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: ShipmentScalarWhereInput | ShipmentScalarWhereInput[]
  }

  export type Order_ItemUncheckedUpdateManyWithoutOrderNestedInput = {
    create?: XOR<Order_ItemCreateWithoutOrderInput, Order_ItemUncheckedCreateWithoutOrderInput> | Order_ItemCreateWithoutOrderInput[] | Order_ItemUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: Order_ItemCreateOrConnectWithoutOrderInput | Order_ItemCreateOrConnectWithoutOrderInput[]
    upsert?: Order_ItemUpsertWithWhereUniqueWithoutOrderInput | Order_ItemUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: Order_ItemCreateManyOrderInputEnvelope
    set?: Order_ItemWhereUniqueInput | Order_ItemWhereUniqueInput[]
    disconnect?: Order_ItemWhereUniqueInput | Order_ItemWhereUniqueInput[]
    delete?: Order_ItemWhereUniqueInput | Order_ItemWhereUniqueInput[]
    connect?: Order_ItemWhereUniqueInput | Order_ItemWhereUniqueInput[]
    update?: Order_ItemUpdateWithWhereUniqueWithoutOrderInput | Order_ItemUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: Order_ItemUpdateManyWithWhereWithoutOrderInput | Order_ItemUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: Order_ItemScalarWhereInput | Order_ItemScalarWhereInput[]
  }

  export type ShipmentUncheckedUpdateManyWithoutOrderNestedInput = {
    create?: XOR<ShipmentCreateWithoutOrderInput, ShipmentUncheckedCreateWithoutOrderInput> | ShipmentCreateWithoutOrderInput[] | ShipmentUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: ShipmentCreateOrConnectWithoutOrderInput | ShipmentCreateOrConnectWithoutOrderInput[]
    upsert?: ShipmentUpsertWithWhereUniqueWithoutOrderInput | ShipmentUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: ShipmentCreateManyOrderInputEnvelope
    set?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    disconnect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    delete?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    connect?: ShipmentWhereUniqueInput | ShipmentWhereUniqueInput[]
    update?: ShipmentUpdateWithWhereUniqueWithoutOrderInput | ShipmentUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: ShipmentUpdateManyWithWhereWithoutOrderInput | ShipmentUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: ShipmentScalarWhereInput | ShipmentScalarWhereInput[]
  }

  export type Export_OrderCreateNestedOneWithoutItemsInput = {
    create?: XOR<Export_OrderCreateWithoutItemsInput, Export_OrderUncheckedCreateWithoutItemsInput>
    connectOrCreate?: Export_OrderCreateOrConnectWithoutItemsInput
    connect?: Export_OrderWhereUniqueInput
  }

  export type ProductCreateNestedOneWithoutOrder_itemsInput = {
    create?: XOR<ProductCreateWithoutOrder_itemsInput, ProductUncheckedCreateWithoutOrder_itemsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutOrder_itemsInput
    connect?: ProductWhereUniqueInput
  }

  export type Export_OrderUpdateOneRequiredWithoutItemsNestedInput = {
    create?: XOR<Export_OrderCreateWithoutItemsInput, Export_OrderUncheckedCreateWithoutItemsInput>
    connectOrCreate?: Export_OrderCreateOrConnectWithoutItemsInput
    upsert?: Export_OrderUpsertWithoutItemsInput
    connect?: Export_OrderWhereUniqueInput
    update?: XOR<XOR<Export_OrderUpdateToOneWithWhereWithoutItemsInput, Export_OrderUpdateWithoutItemsInput>, Export_OrderUncheckedUpdateWithoutItemsInput>
  }

  export type ProductUpdateOneRequiredWithoutOrder_itemsNestedInput = {
    create?: XOR<ProductCreateWithoutOrder_itemsInput, ProductUncheckedCreateWithoutOrder_itemsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutOrder_itemsInput
    upsert?: ProductUpsertWithoutOrder_itemsInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutOrder_itemsInput, ProductUpdateWithoutOrder_itemsInput>, ProductUncheckedUpdateWithoutOrder_itemsInput>
  }

  export type Export_OrderCreateNestedOneWithoutShipmentsInput = {
    create?: XOR<Export_OrderCreateWithoutShipmentsInput, Export_OrderUncheckedCreateWithoutShipmentsInput>
    connectOrCreate?: Export_OrderCreateOrConnectWithoutShipmentsInput
    connect?: Export_OrderWhereUniqueInput
  }

  export type Export_DocumentCreateNestedManyWithoutShipmentInput = {
    create?: XOR<Export_DocumentCreateWithoutShipmentInput, Export_DocumentUncheckedCreateWithoutShipmentInput> | Export_DocumentCreateWithoutShipmentInput[] | Export_DocumentUncheckedCreateWithoutShipmentInput[]
    connectOrCreate?: Export_DocumentCreateOrConnectWithoutShipmentInput | Export_DocumentCreateOrConnectWithoutShipmentInput[]
    createMany?: Export_DocumentCreateManyShipmentInputEnvelope
    connect?: Export_DocumentWhereUniqueInput | Export_DocumentWhereUniqueInput[]
  }

  export type Export_DocumentUncheckedCreateNestedManyWithoutShipmentInput = {
    create?: XOR<Export_DocumentCreateWithoutShipmentInput, Export_DocumentUncheckedCreateWithoutShipmentInput> | Export_DocumentCreateWithoutShipmentInput[] | Export_DocumentUncheckedCreateWithoutShipmentInput[]
    connectOrCreate?: Export_DocumentCreateOrConnectWithoutShipmentInput | Export_DocumentCreateOrConnectWithoutShipmentInput[]
    createMany?: Export_DocumentCreateManyShipmentInputEnvelope
    connect?: Export_DocumentWhereUniqueInput | Export_DocumentWhereUniqueInput[]
  }

  export type Export_OrderUpdateOneRequiredWithoutShipmentsNestedInput = {
    create?: XOR<Export_OrderCreateWithoutShipmentsInput, Export_OrderUncheckedCreateWithoutShipmentsInput>
    connectOrCreate?: Export_OrderCreateOrConnectWithoutShipmentsInput
    upsert?: Export_OrderUpsertWithoutShipmentsInput
    connect?: Export_OrderWhereUniqueInput
    update?: XOR<XOR<Export_OrderUpdateToOneWithWhereWithoutShipmentsInput, Export_OrderUpdateWithoutShipmentsInput>, Export_OrderUncheckedUpdateWithoutShipmentsInput>
  }

  export type Export_DocumentUpdateManyWithoutShipmentNestedInput = {
    create?: XOR<Export_DocumentCreateWithoutShipmentInput, Export_DocumentUncheckedCreateWithoutShipmentInput> | Export_DocumentCreateWithoutShipmentInput[] | Export_DocumentUncheckedCreateWithoutShipmentInput[]
    connectOrCreate?: Export_DocumentCreateOrConnectWithoutShipmentInput | Export_DocumentCreateOrConnectWithoutShipmentInput[]
    upsert?: Export_DocumentUpsertWithWhereUniqueWithoutShipmentInput | Export_DocumentUpsertWithWhereUniqueWithoutShipmentInput[]
    createMany?: Export_DocumentCreateManyShipmentInputEnvelope
    set?: Export_DocumentWhereUniqueInput | Export_DocumentWhereUniqueInput[]
    disconnect?: Export_DocumentWhereUniqueInput | Export_DocumentWhereUniqueInput[]
    delete?: Export_DocumentWhereUniqueInput | Export_DocumentWhereUniqueInput[]
    connect?: Export_DocumentWhereUniqueInput | Export_DocumentWhereUniqueInput[]
    update?: Export_DocumentUpdateWithWhereUniqueWithoutShipmentInput | Export_DocumentUpdateWithWhereUniqueWithoutShipmentInput[]
    updateMany?: Export_DocumentUpdateManyWithWhereWithoutShipmentInput | Export_DocumentUpdateManyWithWhereWithoutShipmentInput[]
    deleteMany?: Export_DocumentScalarWhereInput | Export_DocumentScalarWhereInput[]
  }

  export type Export_DocumentUncheckedUpdateManyWithoutShipmentNestedInput = {
    create?: XOR<Export_DocumentCreateWithoutShipmentInput, Export_DocumentUncheckedCreateWithoutShipmentInput> | Export_DocumentCreateWithoutShipmentInput[] | Export_DocumentUncheckedCreateWithoutShipmentInput[]
    connectOrCreate?: Export_DocumentCreateOrConnectWithoutShipmentInput | Export_DocumentCreateOrConnectWithoutShipmentInput[]
    upsert?: Export_DocumentUpsertWithWhereUniqueWithoutShipmentInput | Export_DocumentUpsertWithWhereUniqueWithoutShipmentInput[]
    createMany?: Export_DocumentCreateManyShipmentInputEnvelope
    set?: Export_DocumentWhereUniqueInput | Export_DocumentWhereUniqueInput[]
    disconnect?: Export_DocumentWhereUniqueInput | Export_DocumentWhereUniqueInput[]
    delete?: Export_DocumentWhereUniqueInput | Export_DocumentWhereUniqueInput[]
    connect?: Export_DocumentWhereUniqueInput | Export_DocumentWhereUniqueInput[]
    update?: Export_DocumentUpdateWithWhereUniqueWithoutShipmentInput | Export_DocumentUpdateWithWhereUniqueWithoutShipmentInput[]
    updateMany?: Export_DocumentUpdateManyWithWhereWithoutShipmentInput | Export_DocumentUpdateManyWithWhereWithoutShipmentInput[]
    deleteMany?: Export_DocumentScalarWhereInput | Export_DocumentScalarWhereInput[]
  }

  export type ShipmentCreateNestedOneWithoutDocumentsInput = {
    create?: XOR<ShipmentCreateWithoutDocumentsInput, ShipmentUncheckedCreateWithoutDocumentsInput>
    connectOrCreate?: ShipmentCreateOrConnectWithoutDocumentsInput
    connect?: ShipmentWhereUniqueInput
  }

  export type ShipmentUpdateOneRequiredWithoutDocumentsNestedInput = {
    create?: XOR<ShipmentCreateWithoutDocumentsInput, ShipmentUncheckedCreateWithoutDocumentsInput>
    connectOrCreate?: ShipmentCreateOrConnectWithoutDocumentsInput
    upsert?: ShipmentUpsertWithoutDocumentsInput
    connect?: ShipmentWhereUniqueInput
    update?: XOR<XOR<ShipmentUpdateToOneWithWhereWithoutDocumentsInput, ShipmentUpdateWithoutDocumentsInput>, ShipmentUncheckedUpdateWithoutDocumentsInput>
  }

  export type UserCreateNestedManyWithoutRoleInput = {
    create?: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput> | UserCreateWithoutRoleInput[] | UserUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoleInput | UserCreateOrConnectWithoutRoleInput[]
    createMany?: UserCreateManyRoleInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type UserUncheckedCreateNestedManyWithoutRoleInput = {
    create?: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput> | UserCreateWithoutRoleInput[] | UserUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoleInput | UserCreateOrConnectWithoutRoleInput[]
    createMany?: UserCreateManyRoleInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type UserUpdateManyWithoutRoleNestedInput = {
    create?: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput> | UserCreateWithoutRoleInput[] | UserUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoleInput | UserCreateOrConnectWithoutRoleInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutRoleInput | UserUpsertWithWhereUniqueWithoutRoleInput[]
    createMany?: UserCreateManyRoleInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutRoleInput | UserUpdateWithWhereUniqueWithoutRoleInput[]
    updateMany?: UserUpdateManyWithWhereWithoutRoleInput | UserUpdateManyWithWhereWithoutRoleInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type UserUncheckedUpdateManyWithoutRoleNestedInput = {
    create?: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput> | UserCreateWithoutRoleInput[] | UserUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoleInput | UserCreateOrConnectWithoutRoleInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutRoleInput | UserUpsertWithWhereUniqueWithoutRoleInput[]
    createMany?: UserCreateManyRoleInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutRoleInput | UserUpdateWithWhereUniqueWithoutRoleInput[]
    updateMany?: UserUpdateManyWithWhereWithoutRoleInput | UserUpdateManyWithWhereWithoutRoleInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type RoleCreateNestedOneWithoutUsersInput = {
    create?: XOR<RoleCreateWithoutUsersInput, RoleUncheckedCreateWithoutUsersInput>
    connectOrCreate?: RoleCreateOrConnectWithoutUsersInput
    connect?: RoleWhereUniqueInput
  }

  export type QC_InspectionCreateNestedManyWithoutInspectorInput = {
    create?: XOR<QC_InspectionCreateWithoutInspectorInput, QC_InspectionUncheckedCreateWithoutInspectorInput> | QC_InspectionCreateWithoutInspectorInput[] | QC_InspectionUncheckedCreateWithoutInspectorInput[]
    connectOrCreate?: QC_InspectionCreateOrConnectWithoutInspectorInput | QC_InspectionCreateOrConnectWithoutInspectorInput[]
    createMany?: QC_InspectionCreateManyInspectorInputEnvelope
    connect?: QC_InspectionWhereUniqueInput | QC_InspectionWhereUniqueInput[]
  }

  export type QC_InspectionUncheckedCreateNestedManyWithoutInspectorInput = {
    create?: XOR<QC_InspectionCreateWithoutInspectorInput, QC_InspectionUncheckedCreateWithoutInspectorInput> | QC_InspectionCreateWithoutInspectorInput[] | QC_InspectionUncheckedCreateWithoutInspectorInput[]
    connectOrCreate?: QC_InspectionCreateOrConnectWithoutInspectorInput | QC_InspectionCreateOrConnectWithoutInspectorInput[]
    createMany?: QC_InspectionCreateManyInspectorInputEnvelope
    connect?: QC_InspectionWhereUniqueInput | QC_InspectionWhereUniqueInput[]
  }

  export type RoleUpdateOneRequiredWithoutUsersNestedInput = {
    create?: XOR<RoleCreateWithoutUsersInput, RoleUncheckedCreateWithoutUsersInput>
    connectOrCreate?: RoleCreateOrConnectWithoutUsersInput
    upsert?: RoleUpsertWithoutUsersInput
    connect?: RoleWhereUniqueInput
    update?: XOR<XOR<RoleUpdateToOneWithWhereWithoutUsersInput, RoleUpdateWithoutUsersInput>, RoleUncheckedUpdateWithoutUsersInput>
  }

  export type QC_InspectionUpdateManyWithoutInspectorNestedInput = {
    create?: XOR<QC_InspectionCreateWithoutInspectorInput, QC_InspectionUncheckedCreateWithoutInspectorInput> | QC_InspectionCreateWithoutInspectorInput[] | QC_InspectionUncheckedCreateWithoutInspectorInput[]
    connectOrCreate?: QC_InspectionCreateOrConnectWithoutInspectorInput | QC_InspectionCreateOrConnectWithoutInspectorInput[]
    upsert?: QC_InspectionUpsertWithWhereUniqueWithoutInspectorInput | QC_InspectionUpsertWithWhereUniqueWithoutInspectorInput[]
    createMany?: QC_InspectionCreateManyInspectorInputEnvelope
    set?: QC_InspectionWhereUniqueInput | QC_InspectionWhereUniqueInput[]
    disconnect?: QC_InspectionWhereUniqueInput | QC_InspectionWhereUniqueInput[]
    delete?: QC_InspectionWhereUniqueInput | QC_InspectionWhereUniqueInput[]
    connect?: QC_InspectionWhereUniqueInput | QC_InspectionWhereUniqueInput[]
    update?: QC_InspectionUpdateWithWhereUniqueWithoutInspectorInput | QC_InspectionUpdateWithWhereUniqueWithoutInspectorInput[]
    updateMany?: QC_InspectionUpdateManyWithWhereWithoutInspectorInput | QC_InspectionUpdateManyWithWhereWithoutInspectorInput[]
    deleteMany?: QC_InspectionScalarWhereInput | QC_InspectionScalarWhereInput[]
  }

  export type QC_InspectionUncheckedUpdateManyWithoutInspectorNestedInput = {
    create?: XOR<QC_InspectionCreateWithoutInspectorInput, QC_InspectionUncheckedCreateWithoutInspectorInput> | QC_InspectionCreateWithoutInspectorInput[] | QC_InspectionUncheckedCreateWithoutInspectorInput[]
    connectOrCreate?: QC_InspectionCreateOrConnectWithoutInspectorInput | QC_InspectionCreateOrConnectWithoutInspectorInput[]
    upsert?: QC_InspectionUpsertWithWhereUniqueWithoutInspectorInput | QC_InspectionUpsertWithWhereUniqueWithoutInspectorInput[]
    createMany?: QC_InspectionCreateManyInspectorInputEnvelope
    set?: QC_InspectionWhereUniqueInput | QC_InspectionWhereUniqueInput[]
    disconnect?: QC_InspectionWhereUniqueInput | QC_InspectionWhereUniqueInput[]
    delete?: QC_InspectionWhereUniqueInput | QC_InspectionWhereUniqueInput[]
    connect?: QC_InspectionWhereUniqueInput | QC_InspectionWhereUniqueInput[]
    update?: QC_InspectionUpdateWithWhereUniqueWithoutInspectorInput | QC_InspectionUpdateWithWhereUniqueWithoutInspectorInput[]
    updateMany?: QC_InspectionUpdateManyWithWhereWithoutInspectorInput | QC_InspectionUpdateManyWithWhereWithoutInspectorInput[]
    deleteMany?: QC_InspectionScalarWhereInput | QC_InspectionScalarWhereInput[]
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type BatchCreateWithoutSupplierInput = {
    Batch_ID: number
    Date_Received: Date | string
    Weight: Decimal | DecimalJsLike | number | string
    Status?: string
    product: ProductCreateNestedOneWithoutBatchesInput
    qc_inspections?: QC_InspectionCreateNestedManyWithoutBatchInput
    inventory?: InventoryCreateNestedOneWithoutBatchInput
  }

  export type BatchUncheckedCreateWithoutSupplierInput = {
    Batch_ID: number
    Product_ID: number
    Date_Received: Date | string
    Weight: Decimal | DecimalJsLike | number | string
    Status?: string
    qc_inspections?: QC_InspectionUncheckedCreateNestedManyWithoutBatchInput
    inventory?: InventoryUncheckedCreateNestedOneWithoutBatchInput
  }

  export type BatchCreateOrConnectWithoutSupplierInput = {
    where: BatchWhereUniqueInput
    create: XOR<BatchCreateWithoutSupplierInput, BatchUncheckedCreateWithoutSupplierInput>
  }

  export type BatchCreateManySupplierInputEnvelope = {
    data: BatchCreateManySupplierInput | BatchCreateManySupplierInput[]
    skipDuplicates?: boolean
  }

  export type BatchUpsertWithWhereUniqueWithoutSupplierInput = {
    where: BatchWhereUniqueInput
    update: XOR<BatchUpdateWithoutSupplierInput, BatchUncheckedUpdateWithoutSupplierInput>
    create: XOR<BatchCreateWithoutSupplierInput, BatchUncheckedCreateWithoutSupplierInput>
  }

  export type BatchUpdateWithWhereUniqueWithoutSupplierInput = {
    where: BatchWhereUniqueInput
    data: XOR<BatchUpdateWithoutSupplierInput, BatchUncheckedUpdateWithoutSupplierInput>
  }

  export type BatchUpdateManyWithWhereWithoutSupplierInput = {
    where: BatchScalarWhereInput
    data: XOR<BatchUpdateManyMutationInput, BatchUncheckedUpdateManyWithoutSupplierInput>
  }

  export type BatchScalarWhereInput = {
    AND?: BatchScalarWhereInput | BatchScalarWhereInput[]
    OR?: BatchScalarWhereInput[]
    NOT?: BatchScalarWhereInput | BatchScalarWhereInput[]
    Batch_ID?: IntFilter<"Batch"> | number
    Supplier_ID?: IntFilter<"Batch"> | number
    Product_ID?: IntFilter<"Batch"> | number
    Date_Received?: DateTimeFilter<"Batch"> | Date | string
    Weight?: DecimalFilter<"Batch"> | Decimal | DecimalJsLike | number | string
    Status?: StringFilter<"Batch"> | string
  }

  export type BatchCreateWithoutProductInput = {
    Batch_ID: number
    Date_Received: Date | string
    Weight: Decimal | DecimalJsLike | number | string
    Status?: string
    supplier: SupplierCreateNestedOneWithoutBatchesInput
    qc_inspections?: QC_InspectionCreateNestedManyWithoutBatchInput
    inventory?: InventoryCreateNestedOneWithoutBatchInput
  }

  export type BatchUncheckedCreateWithoutProductInput = {
    Batch_ID: number
    Supplier_ID: number
    Date_Received: Date | string
    Weight: Decimal | DecimalJsLike | number | string
    Status?: string
    qc_inspections?: QC_InspectionUncheckedCreateNestedManyWithoutBatchInput
    inventory?: InventoryUncheckedCreateNestedOneWithoutBatchInput
  }

  export type BatchCreateOrConnectWithoutProductInput = {
    where: BatchWhereUniqueInput
    create: XOR<BatchCreateWithoutProductInput, BatchUncheckedCreateWithoutProductInput>
  }

  export type BatchCreateManyProductInputEnvelope = {
    data: BatchCreateManyProductInput | BatchCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type Order_ItemCreateWithoutProductInput = {
    Quantity: Decimal | DecimalJsLike | number | string
    Price: Decimal | DecimalJsLike | number | string
    order: Export_OrderCreateNestedOneWithoutItemsInput
  }

  export type Order_ItemUncheckedCreateWithoutProductInput = {
    Order_ID: number
    Quantity: Decimal | DecimalJsLike | number | string
    Price: Decimal | DecimalJsLike | number | string
  }

  export type Order_ItemCreateOrConnectWithoutProductInput = {
    where: Order_ItemWhereUniqueInput
    create: XOR<Order_ItemCreateWithoutProductInput, Order_ItemUncheckedCreateWithoutProductInput>
  }

  export type Order_ItemCreateManyProductInputEnvelope = {
    data: Order_ItemCreateManyProductInput | Order_ItemCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type BatchUpsertWithWhereUniqueWithoutProductInput = {
    where: BatchWhereUniqueInput
    update: XOR<BatchUpdateWithoutProductInput, BatchUncheckedUpdateWithoutProductInput>
    create: XOR<BatchCreateWithoutProductInput, BatchUncheckedCreateWithoutProductInput>
  }

  export type BatchUpdateWithWhereUniqueWithoutProductInput = {
    where: BatchWhereUniqueInput
    data: XOR<BatchUpdateWithoutProductInput, BatchUncheckedUpdateWithoutProductInput>
  }

  export type BatchUpdateManyWithWhereWithoutProductInput = {
    where: BatchScalarWhereInput
    data: XOR<BatchUpdateManyMutationInput, BatchUncheckedUpdateManyWithoutProductInput>
  }

  export type Order_ItemUpsertWithWhereUniqueWithoutProductInput = {
    where: Order_ItemWhereUniqueInput
    update: XOR<Order_ItemUpdateWithoutProductInput, Order_ItemUncheckedUpdateWithoutProductInput>
    create: XOR<Order_ItemCreateWithoutProductInput, Order_ItemUncheckedCreateWithoutProductInput>
  }

  export type Order_ItemUpdateWithWhereUniqueWithoutProductInput = {
    where: Order_ItemWhereUniqueInput
    data: XOR<Order_ItemUpdateWithoutProductInput, Order_ItemUncheckedUpdateWithoutProductInput>
  }

  export type Order_ItemUpdateManyWithWhereWithoutProductInput = {
    where: Order_ItemScalarWhereInput
    data: XOR<Order_ItemUpdateManyMutationInput, Order_ItemUncheckedUpdateManyWithoutProductInput>
  }

  export type Order_ItemScalarWhereInput = {
    AND?: Order_ItemScalarWhereInput | Order_ItemScalarWhereInput[]
    OR?: Order_ItemScalarWhereInput[]
    NOT?: Order_ItemScalarWhereInput | Order_ItemScalarWhereInput[]
    Order_ID?: IntFilter<"Order_Item"> | number
    Product_ID?: IntFilter<"Order_Item"> | number
    Quantity?: DecimalFilter<"Order_Item"> | Decimal | DecimalJsLike | number | string
    Price?: DecimalFilter<"Order_Item"> | Decimal | DecimalJsLike | number | string
  }

  export type SupplierCreateWithoutBatchesInput = {
    Supplier_ID: number
    Supplier_Name: string
    Address?: string | null
    Phone?: string | null
    Status?: string
  }

  export type SupplierUncheckedCreateWithoutBatchesInput = {
    Supplier_ID: number
    Supplier_Name: string
    Address?: string | null
    Phone?: string | null
    Status?: string
  }

  export type SupplierCreateOrConnectWithoutBatchesInput = {
    where: SupplierWhereUniqueInput
    create: XOR<SupplierCreateWithoutBatchesInput, SupplierUncheckedCreateWithoutBatchesInput>
  }

  export type ProductCreateWithoutBatchesInput = {
    Product_ID: number
    Species: string
    Category?: string | null
    Description?: string | null
    order_items?: Order_ItemCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutBatchesInput = {
    Product_ID: number
    Species: string
    Category?: string | null
    Description?: string | null
    order_items?: Order_ItemUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutBatchesInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutBatchesInput, ProductUncheckedCreateWithoutBatchesInput>
  }

  export type QC_InspectionCreateWithoutBatchInput = {
    QC_ID: number
    Moisture?: Decimal | DecimalJsLike | number | string | null
    Temperature?: Decimal | DecimalJsLike | number | string | null
    Grade?: string | null
    Result: string
    Inspection_Date?: Date | string
    inspector: UserCreateNestedOneWithoutQc_inspectionsInput
  }

  export type QC_InspectionUncheckedCreateWithoutBatchInput = {
    QC_ID: number
    Inspector_ID: number
    Moisture?: Decimal | DecimalJsLike | number | string | null
    Temperature?: Decimal | DecimalJsLike | number | string | null
    Grade?: string | null
    Result: string
    Inspection_Date?: Date | string
  }

  export type QC_InspectionCreateOrConnectWithoutBatchInput = {
    where: QC_InspectionWhereUniqueInput
    create: XOR<QC_InspectionCreateWithoutBatchInput, QC_InspectionUncheckedCreateWithoutBatchInput>
  }

  export type QC_InspectionCreateManyBatchInputEnvelope = {
    data: QC_InspectionCreateManyBatchInput | QC_InspectionCreateManyBatchInput[]
    skipDuplicates?: boolean
  }

  export type InventoryCreateWithoutBatchInput = {
    Available_Quantity?: Decimal | DecimalJsLike | number | string
    location?: Storage_LocationCreateNestedOneWithoutInventoriesInput
  }

  export type InventoryUncheckedCreateWithoutBatchInput = {
    Available_Quantity?: Decimal | DecimalJsLike | number | string
    Location_ID?: number | null
  }

  export type InventoryCreateOrConnectWithoutBatchInput = {
    where: InventoryWhereUniqueInput
    create: XOR<InventoryCreateWithoutBatchInput, InventoryUncheckedCreateWithoutBatchInput>
  }

  export type SupplierUpsertWithoutBatchesInput = {
    update: XOR<SupplierUpdateWithoutBatchesInput, SupplierUncheckedUpdateWithoutBatchesInput>
    create: XOR<SupplierCreateWithoutBatchesInput, SupplierUncheckedCreateWithoutBatchesInput>
    where?: SupplierWhereInput
  }

  export type SupplierUpdateToOneWithWhereWithoutBatchesInput = {
    where?: SupplierWhereInput
    data: XOR<SupplierUpdateWithoutBatchesInput, SupplierUncheckedUpdateWithoutBatchesInput>
  }

  export type SupplierUpdateWithoutBatchesInput = {
    Supplier_ID?: IntFieldUpdateOperationsInput | number
    Supplier_Name?: StringFieldUpdateOperationsInput | string
    Address?: NullableStringFieldUpdateOperationsInput | string | null
    Phone?: NullableStringFieldUpdateOperationsInput | string | null
    Status?: StringFieldUpdateOperationsInput | string
  }

  export type SupplierUncheckedUpdateWithoutBatchesInput = {
    Supplier_ID?: IntFieldUpdateOperationsInput | number
    Supplier_Name?: StringFieldUpdateOperationsInput | string
    Address?: NullableStringFieldUpdateOperationsInput | string | null
    Phone?: NullableStringFieldUpdateOperationsInput | string | null
    Status?: StringFieldUpdateOperationsInput | string
  }

  export type ProductUpsertWithoutBatchesInput = {
    update: XOR<ProductUpdateWithoutBatchesInput, ProductUncheckedUpdateWithoutBatchesInput>
    create: XOR<ProductCreateWithoutBatchesInput, ProductUncheckedCreateWithoutBatchesInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutBatchesInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutBatchesInput, ProductUncheckedUpdateWithoutBatchesInput>
  }

  export type ProductUpdateWithoutBatchesInput = {
    Product_ID?: IntFieldUpdateOperationsInput | number
    Species?: StringFieldUpdateOperationsInput | string
    Category?: NullableStringFieldUpdateOperationsInput | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    order_items?: Order_ItemUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutBatchesInput = {
    Product_ID?: IntFieldUpdateOperationsInput | number
    Species?: StringFieldUpdateOperationsInput | string
    Category?: NullableStringFieldUpdateOperationsInput | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    order_items?: Order_ItemUncheckedUpdateManyWithoutProductNestedInput
  }

  export type QC_InspectionUpsertWithWhereUniqueWithoutBatchInput = {
    where: QC_InspectionWhereUniqueInput
    update: XOR<QC_InspectionUpdateWithoutBatchInput, QC_InspectionUncheckedUpdateWithoutBatchInput>
    create: XOR<QC_InspectionCreateWithoutBatchInput, QC_InspectionUncheckedCreateWithoutBatchInput>
  }

  export type QC_InspectionUpdateWithWhereUniqueWithoutBatchInput = {
    where: QC_InspectionWhereUniqueInput
    data: XOR<QC_InspectionUpdateWithoutBatchInput, QC_InspectionUncheckedUpdateWithoutBatchInput>
  }

  export type QC_InspectionUpdateManyWithWhereWithoutBatchInput = {
    where: QC_InspectionScalarWhereInput
    data: XOR<QC_InspectionUpdateManyMutationInput, QC_InspectionUncheckedUpdateManyWithoutBatchInput>
  }

  export type QC_InspectionScalarWhereInput = {
    AND?: QC_InspectionScalarWhereInput | QC_InspectionScalarWhereInput[]
    OR?: QC_InspectionScalarWhereInput[]
    NOT?: QC_InspectionScalarWhereInput | QC_InspectionScalarWhereInput[]
    QC_ID?: IntFilter<"QC_Inspection"> | number
    Batch_ID?: IntFilter<"QC_Inspection"> | number
    Inspector_ID?: IntFilter<"QC_Inspection"> | number
    Moisture?: DecimalNullableFilter<"QC_Inspection"> | Decimal | DecimalJsLike | number | string | null
    Temperature?: DecimalNullableFilter<"QC_Inspection"> | Decimal | DecimalJsLike | number | string | null
    Grade?: StringNullableFilter<"QC_Inspection"> | string | null
    Result?: StringFilter<"QC_Inspection"> | string
    Inspection_Date?: DateTimeFilter<"QC_Inspection"> | Date | string
  }

  export type InventoryUpsertWithoutBatchInput = {
    update: XOR<InventoryUpdateWithoutBatchInput, InventoryUncheckedUpdateWithoutBatchInput>
    create: XOR<InventoryCreateWithoutBatchInput, InventoryUncheckedCreateWithoutBatchInput>
    where?: InventoryWhereInput
  }

  export type InventoryUpdateToOneWithWhereWithoutBatchInput = {
    where?: InventoryWhereInput
    data: XOR<InventoryUpdateWithoutBatchInput, InventoryUncheckedUpdateWithoutBatchInput>
  }

  export type InventoryUpdateWithoutBatchInput = {
    Available_Quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    location?: Storage_LocationUpdateOneWithoutInventoriesNestedInput
  }

  export type InventoryUncheckedUpdateWithoutBatchInput = {
    Available_Quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Location_ID?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type BatchCreateWithoutQc_inspectionsInput = {
    Batch_ID: number
    Date_Received: Date | string
    Weight: Decimal | DecimalJsLike | number | string
    Status?: string
    supplier: SupplierCreateNestedOneWithoutBatchesInput
    product: ProductCreateNestedOneWithoutBatchesInput
    inventory?: InventoryCreateNestedOneWithoutBatchInput
  }

  export type BatchUncheckedCreateWithoutQc_inspectionsInput = {
    Batch_ID: number
    Supplier_ID: number
    Product_ID: number
    Date_Received: Date | string
    Weight: Decimal | DecimalJsLike | number | string
    Status?: string
    inventory?: InventoryUncheckedCreateNestedOneWithoutBatchInput
  }

  export type BatchCreateOrConnectWithoutQc_inspectionsInput = {
    where: BatchWhereUniqueInput
    create: XOR<BatchCreateWithoutQc_inspectionsInput, BatchUncheckedCreateWithoutQc_inspectionsInput>
  }

  export type UserCreateWithoutQc_inspectionsInput = {
    User_ID: number
    Full_Name: string
    Email: string
    Password_Hash: string
    role: RoleCreateNestedOneWithoutUsersInput
  }

  export type UserUncheckedCreateWithoutQc_inspectionsInput = {
    User_ID: number
    Full_Name: string
    Role_ID: number
    Email: string
    Password_Hash: string
  }

  export type UserCreateOrConnectWithoutQc_inspectionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutQc_inspectionsInput, UserUncheckedCreateWithoutQc_inspectionsInput>
  }

  export type BatchUpsertWithoutQc_inspectionsInput = {
    update: XOR<BatchUpdateWithoutQc_inspectionsInput, BatchUncheckedUpdateWithoutQc_inspectionsInput>
    create: XOR<BatchCreateWithoutQc_inspectionsInput, BatchUncheckedCreateWithoutQc_inspectionsInput>
    where?: BatchWhereInput
  }

  export type BatchUpdateToOneWithWhereWithoutQc_inspectionsInput = {
    where?: BatchWhereInput
    data: XOR<BatchUpdateWithoutQc_inspectionsInput, BatchUncheckedUpdateWithoutQc_inspectionsInput>
  }

  export type BatchUpdateWithoutQc_inspectionsInput = {
    Batch_ID?: IntFieldUpdateOperationsInput | number
    Date_Received?: DateTimeFieldUpdateOperationsInput | Date | string
    Weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Status?: StringFieldUpdateOperationsInput | string
    supplier?: SupplierUpdateOneRequiredWithoutBatchesNestedInput
    product?: ProductUpdateOneRequiredWithoutBatchesNestedInput
    inventory?: InventoryUpdateOneWithoutBatchNestedInput
  }

  export type BatchUncheckedUpdateWithoutQc_inspectionsInput = {
    Batch_ID?: IntFieldUpdateOperationsInput | number
    Supplier_ID?: IntFieldUpdateOperationsInput | number
    Product_ID?: IntFieldUpdateOperationsInput | number
    Date_Received?: DateTimeFieldUpdateOperationsInput | Date | string
    Weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Status?: StringFieldUpdateOperationsInput | string
    inventory?: InventoryUncheckedUpdateOneWithoutBatchNestedInput
  }

  export type UserUpsertWithoutQc_inspectionsInput = {
    update: XOR<UserUpdateWithoutQc_inspectionsInput, UserUncheckedUpdateWithoutQc_inspectionsInput>
    create: XOR<UserCreateWithoutQc_inspectionsInput, UserUncheckedCreateWithoutQc_inspectionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutQc_inspectionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutQc_inspectionsInput, UserUncheckedUpdateWithoutQc_inspectionsInput>
  }

  export type UserUpdateWithoutQc_inspectionsInput = {
    User_ID?: IntFieldUpdateOperationsInput | number
    Full_Name?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Password_Hash?: StringFieldUpdateOperationsInput | string
    role?: RoleUpdateOneRequiredWithoutUsersNestedInput
  }

  export type UserUncheckedUpdateWithoutQc_inspectionsInput = {
    User_ID?: IntFieldUpdateOperationsInput | number
    Full_Name?: StringFieldUpdateOperationsInput | string
    Role_ID?: IntFieldUpdateOperationsInput | number
    Email?: StringFieldUpdateOperationsInput | string
    Password_Hash?: StringFieldUpdateOperationsInput | string
  }

  export type BatchCreateWithoutInventoryInput = {
    Batch_ID: number
    Date_Received: Date | string
    Weight: Decimal | DecimalJsLike | number | string
    Status?: string
    supplier: SupplierCreateNestedOneWithoutBatchesInput
    product: ProductCreateNestedOneWithoutBatchesInput
    qc_inspections?: QC_InspectionCreateNestedManyWithoutBatchInput
  }

  export type BatchUncheckedCreateWithoutInventoryInput = {
    Batch_ID: number
    Supplier_ID: number
    Product_ID: number
    Date_Received: Date | string
    Weight: Decimal | DecimalJsLike | number | string
    Status?: string
    qc_inspections?: QC_InspectionUncheckedCreateNestedManyWithoutBatchInput
  }

  export type BatchCreateOrConnectWithoutInventoryInput = {
    where: BatchWhereUniqueInput
    create: XOR<BatchCreateWithoutInventoryInput, BatchUncheckedCreateWithoutInventoryInput>
  }

  export type Storage_LocationCreateWithoutInventoriesInput = {
    Location_ID: number
    Location_Name: string
    Capacity?: Decimal | DecimalJsLike | number | string | null
  }

  export type Storage_LocationUncheckedCreateWithoutInventoriesInput = {
    Location_ID: number
    Location_Name: string
    Capacity?: Decimal | DecimalJsLike | number | string | null
  }

  export type Storage_LocationCreateOrConnectWithoutInventoriesInput = {
    where: Storage_LocationWhereUniqueInput
    create: XOR<Storage_LocationCreateWithoutInventoriesInput, Storage_LocationUncheckedCreateWithoutInventoriesInput>
  }

  export type BatchUpsertWithoutInventoryInput = {
    update: XOR<BatchUpdateWithoutInventoryInput, BatchUncheckedUpdateWithoutInventoryInput>
    create: XOR<BatchCreateWithoutInventoryInput, BatchUncheckedCreateWithoutInventoryInput>
    where?: BatchWhereInput
  }

  export type BatchUpdateToOneWithWhereWithoutInventoryInput = {
    where?: BatchWhereInput
    data: XOR<BatchUpdateWithoutInventoryInput, BatchUncheckedUpdateWithoutInventoryInput>
  }

  export type BatchUpdateWithoutInventoryInput = {
    Batch_ID?: IntFieldUpdateOperationsInput | number
    Date_Received?: DateTimeFieldUpdateOperationsInput | Date | string
    Weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Status?: StringFieldUpdateOperationsInput | string
    supplier?: SupplierUpdateOneRequiredWithoutBatchesNestedInput
    product?: ProductUpdateOneRequiredWithoutBatchesNestedInput
    qc_inspections?: QC_InspectionUpdateManyWithoutBatchNestedInput
  }

  export type BatchUncheckedUpdateWithoutInventoryInput = {
    Batch_ID?: IntFieldUpdateOperationsInput | number
    Supplier_ID?: IntFieldUpdateOperationsInput | number
    Product_ID?: IntFieldUpdateOperationsInput | number
    Date_Received?: DateTimeFieldUpdateOperationsInput | Date | string
    Weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Status?: StringFieldUpdateOperationsInput | string
    qc_inspections?: QC_InspectionUncheckedUpdateManyWithoutBatchNestedInput
  }

  export type Storage_LocationUpsertWithoutInventoriesInput = {
    update: XOR<Storage_LocationUpdateWithoutInventoriesInput, Storage_LocationUncheckedUpdateWithoutInventoriesInput>
    create: XOR<Storage_LocationCreateWithoutInventoriesInput, Storage_LocationUncheckedCreateWithoutInventoriesInput>
    where?: Storage_LocationWhereInput
  }

  export type Storage_LocationUpdateToOneWithWhereWithoutInventoriesInput = {
    where?: Storage_LocationWhereInput
    data: XOR<Storage_LocationUpdateWithoutInventoriesInput, Storage_LocationUncheckedUpdateWithoutInventoriesInput>
  }

  export type Storage_LocationUpdateWithoutInventoriesInput = {
    Location_ID?: IntFieldUpdateOperationsInput | number
    Location_Name?: StringFieldUpdateOperationsInput | string
    Capacity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type Storage_LocationUncheckedUpdateWithoutInventoriesInput = {
    Location_ID?: IntFieldUpdateOperationsInput | number
    Location_Name?: StringFieldUpdateOperationsInput | string
    Capacity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type InventoryCreateWithoutLocationInput = {
    Available_Quantity?: Decimal | DecimalJsLike | number | string
    batch: BatchCreateNestedOneWithoutInventoryInput
  }

  export type InventoryUncheckedCreateWithoutLocationInput = {
    Batch_ID: number
    Available_Quantity?: Decimal | DecimalJsLike | number | string
  }

  export type InventoryCreateOrConnectWithoutLocationInput = {
    where: InventoryWhereUniqueInput
    create: XOR<InventoryCreateWithoutLocationInput, InventoryUncheckedCreateWithoutLocationInput>
  }

  export type InventoryCreateManyLocationInputEnvelope = {
    data: InventoryCreateManyLocationInput | InventoryCreateManyLocationInput[]
    skipDuplicates?: boolean
  }

  export type InventoryUpsertWithWhereUniqueWithoutLocationInput = {
    where: InventoryWhereUniqueInput
    update: XOR<InventoryUpdateWithoutLocationInput, InventoryUncheckedUpdateWithoutLocationInput>
    create: XOR<InventoryCreateWithoutLocationInput, InventoryUncheckedCreateWithoutLocationInput>
  }

  export type InventoryUpdateWithWhereUniqueWithoutLocationInput = {
    where: InventoryWhereUniqueInput
    data: XOR<InventoryUpdateWithoutLocationInput, InventoryUncheckedUpdateWithoutLocationInput>
  }

  export type InventoryUpdateManyWithWhereWithoutLocationInput = {
    where: InventoryScalarWhereInput
    data: XOR<InventoryUpdateManyMutationInput, InventoryUncheckedUpdateManyWithoutLocationInput>
  }

  export type InventoryScalarWhereInput = {
    AND?: InventoryScalarWhereInput | InventoryScalarWhereInput[]
    OR?: InventoryScalarWhereInput[]
    NOT?: InventoryScalarWhereInput | InventoryScalarWhereInput[]
    Batch_ID?: IntFilter<"Inventory"> | number
    Available_Quantity?: DecimalFilter<"Inventory"> | Decimal | DecimalJsLike | number | string
    Location_ID?: IntNullableFilter<"Inventory"> | number | null
  }

  export type Export_OrderCreateWithoutCustomerInput = {
    Order_ID: number
    Order_Date: Date | string
    Shipping_Date?: Date | string | null
    Status?: string
    items?: Order_ItemCreateNestedManyWithoutOrderInput
    shipments?: ShipmentCreateNestedManyWithoutOrderInput
  }

  export type Export_OrderUncheckedCreateWithoutCustomerInput = {
    Order_ID: number
    Order_Date: Date | string
    Shipping_Date?: Date | string | null
    Status?: string
    items?: Order_ItemUncheckedCreateNestedManyWithoutOrderInput
    shipments?: ShipmentUncheckedCreateNestedManyWithoutOrderInput
  }

  export type Export_OrderCreateOrConnectWithoutCustomerInput = {
    where: Export_OrderWhereUniqueInput
    create: XOR<Export_OrderCreateWithoutCustomerInput, Export_OrderUncheckedCreateWithoutCustomerInput>
  }

  export type Export_OrderCreateManyCustomerInputEnvelope = {
    data: Export_OrderCreateManyCustomerInput | Export_OrderCreateManyCustomerInput[]
    skipDuplicates?: boolean
  }

  export type Export_OrderUpsertWithWhereUniqueWithoutCustomerInput = {
    where: Export_OrderWhereUniqueInput
    update: XOR<Export_OrderUpdateWithoutCustomerInput, Export_OrderUncheckedUpdateWithoutCustomerInput>
    create: XOR<Export_OrderCreateWithoutCustomerInput, Export_OrderUncheckedCreateWithoutCustomerInput>
  }

  export type Export_OrderUpdateWithWhereUniqueWithoutCustomerInput = {
    where: Export_OrderWhereUniqueInput
    data: XOR<Export_OrderUpdateWithoutCustomerInput, Export_OrderUncheckedUpdateWithoutCustomerInput>
  }

  export type Export_OrderUpdateManyWithWhereWithoutCustomerInput = {
    where: Export_OrderScalarWhereInput
    data: XOR<Export_OrderUpdateManyMutationInput, Export_OrderUncheckedUpdateManyWithoutCustomerInput>
  }

  export type Export_OrderScalarWhereInput = {
    AND?: Export_OrderScalarWhereInput | Export_OrderScalarWhereInput[]
    OR?: Export_OrderScalarWhereInput[]
    NOT?: Export_OrderScalarWhereInput | Export_OrderScalarWhereInput[]
    Order_ID?: IntFilter<"Export_Order"> | number
    Customer_ID?: IntFilter<"Export_Order"> | number
    Order_Date?: DateTimeFilter<"Export_Order"> | Date | string
    Shipping_Date?: DateTimeNullableFilter<"Export_Order"> | Date | string | null
    Status?: StringFilter<"Export_Order"> | string
  }

  export type CustomerCreateWithoutOrdersInput = {
    Customer_ID: number
    Customer_Name: string
    Country?: string | null
    Contact_Info?: string | null
  }

  export type CustomerUncheckedCreateWithoutOrdersInput = {
    Customer_ID: number
    Customer_Name: string
    Country?: string | null
    Contact_Info?: string | null
  }

  export type CustomerCreateOrConnectWithoutOrdersInput = {
    where: CustomerWhereUniqueInput
    create: XOR<CustomerCreateWithoutOrdersInput, CustomerUncheckedCreateWithoutOrdersInput>
  }

  export type Order_ItemCreateWithoutOrderInput = {
    Quantity: Decimal | DecimalJsLike | number | string
    Price: Decimal | DecimalJsLike | number | string
    product: ProductCreateNestedOneWithoutOrder_itemsInput
  }

  export type Order_ItemUncheckedCreateWithoutOrderInput = {
    Product_ID: number
    Quantity: Decimal | DecimalJsLike | number | string
    Price: Decimal | DecimalJsLike | number | string
  }

  export type Order_ItemCreateOrConnectWithoutOrderInput = {
    where: Order_ItemWhereUniqueInput
    create: XOR<Order_ItemCreateWithoutOrderInput, Order_ItemUncheckedCreateWithoutOrderInput>
  }

  export type Order_ItemCreateManyOrderInputEnvelope = {
    data: Order_ItemCreateManyOrderInput | Order_ItemCreateManyOrderInput[]
    skipDuplicates?: boolean
  }

  export type ShipmentCreateWithoutOrderInput = {
    Shipment_ID: number
    Shipment_Date: Date | string
    Carrier?: string | null
    Vehicle_Number?: string | null
    documents?: Export_DocumentCreateNestedManyWithoutShipmentInput
  }

  export type ShipmentUncheckedCreateWithoutOrderInput = {
    Shipment_ID: number
    Shipment_Date: Date | string
    Carrier?: string | null
    Vehicle_Number?: string | null
    documents?: Export_DocumentUncheckedCreateNestedManyWithoutShipmentInput
  }

  export type ShipmentCreateOrConnectWithoutOrderInput = {
    where: ShipmentWhereUniqueInput
    create: XOR<ShipmentCreateWithoutOrderInput, ShipmentUncheckedCreateWithoutOrderInput>
  }

  export type ShipmentCreateManyOrderInputEnvelope = {
    data: ShipmentCreateManyOrderInput | ShipmentCreateManyOrderInput[]
    skipDuplicates?: boolean
  }

  export type CustomerUpsertWithoutOrdersInput = {
    update: XOR<CustomerUpdateWithoutOrdersInput, CustomerUncheckedUpdateWithoutOrdersInput>
    create: XOR<CustomerCreateWithoutOrdersInput, CustomerUncheckedCreateWithoutOrdersInput>
    where?: CustomerWhereInput
  }

  export type CustomerUpdateToOneWithWhereWithoutOrdersInput = {
    where?: CustomerWhereInput
    data: XOR<CustomerUpdateWithoutOrdersInput, CustomerUncheckedUpdateWithoutOrdersInput>
  }

  export type CustomerUpdateWithoutOrdersInput = {
    Customer_ID?: IntFieldUpdateOperationsInput | number
    Customer_Name?: StringFieldUpdateOperationsInput | string
    Country?: NullableStringFieldUpdateOperationsInput | string | null
    Contact_Info?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CustomerUncheckedUpdateWithoutOrdersInput = {
    Customer_ID?: IntFieldUpdateOperationsInput | number
    Customer_Name?: StringFieldUpdateOperationsInput | string
    Country?: NullableStringFieldUpdateOperationsInput | string | null
    Contact_Info?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type Order_ItemUpsertWithWhereUniqueWithoutOrderInput = {
    where: Order_ItemWhereUniqueInput
    update: XOR<Order_ItemUpdateWithoutOrderInput, Order_ItemUncheckedUpdateWithoutOrderInput>
    create: XOR<Order_ItemCreateWithoutOrderInput, Order_ItemUncheckedCreateWithoutOrderInput>
  }

  export type Order_ItemUpdateWithWhereUniqueWithoutOrderInput = {
    where: Order_ItemWhereUniqueInput
    data: XOR<Order_ItemUpdateWithoutOrderInput, Order_ItemUncheckedUpdateWithoutOrderInput>
  }

  export type Order_ItemUpdateManyWithWhereWithoutOrderInput = {
    where: Order_ItemScalarWhereInput
    data: XOR<Order_ItemUpdateManyMutationInput, Order_ItemUncheckedUpdateManyWithoutOrderInput>
  }

  export type ShipmentUpsertWithWhereUniqueWithoutOrderInput = {
    where: ShipmentWhereUniqueInput
    update: XOR<ShipmentUpdateWithoutOrderInput, ShipmentUncheckedUpdateWithoutOrderInput>
    create: XOR<ShipmentCreateWithoutOrderInput, ShipmentUncheckedCreateWithoutOrderInput>
  }

  export type ShipmentUpdateWithWhereUniqueWithoutOrderInput = {
    where: ShipmentWhereUniqueInput
    data: XOR<ShipmentUpdateWithoutOrderInput, ShipmentUncheckedUpdateWithoutOrderInput>
  }

  export type ShipmentUpdateManyWithWhereWithoutOrderInput = {
    where: ShipmentScalarWhereInput
    data: XOR<ShipmentUpdateManyMutationInput, ShipmentUncheckedUpdateManyWithoutOrderInput>
  }

  export type ShipmentScalarWhereInput = {
    AND?: ShipmentScalarWhereInput | ShipmentScalarWhereInput[]
    OR?: ShipmentScalarWhereInput[]
    NOT?: ShipmentScalarWhereInput | ShipmentScalarWhereInput[]
    Shipment_ID?: IntFilter<"Shipment"> | number
    Order_ID?: IntFilter<"Shipment"> | number
    Shipment_Date?: DateTimeFilter<"Shipment"> | Date | string
    Carrier?: StringNullableFilter<"Shipment"> | string | null
    Vehicle_Number?: StringNullableFilter<"Shipment"> | string | null
  }

  export type Export_OrderCreateWithoutItemsInput = {
    Order_ID: number
    Order_Date: Date | string
    Shipping_Date?: Date | string | null
    Status?: string
    customer: CustomerCreateNestedOneWithoutOrdersInput
    shipments?: ShipmentCreateNestedManyWithoutOrderInput
  }

  export type Export_OrderUncheckedCreateWithoutItemsInput = {
    Order_ID: number
    Customer_ID: number
    Order_Date: Date | string
    Shipping_Date?: Date | string | null
    Status?: string
    shipments?: ShipmentUncheckedCreateNestedManyWithoutOrderInput
  }

  export type Export_OrderCreateOrConnectWithoutItemsInput = {
    where: Export_OrderWhereUniqueInput
    create: XOR<Export_OrderCreateWithoutItemsInput, Export_OrderUncheckedCreateWithoutItemsInput>
  }

  export type ProductCreateWithoutOrder_itemsInput = {
    Product_ID: number
    Species: string
    Category?: string | null
    Description?: string | null
    batches?: BatchCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutOrder_itemsInput = {
    Product_ID: number
    Species: string
    Category?: string | null
    Description?: string | null
    batches?: BatchUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutOrder_itemsInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutOrder_itemsInput, ProductUncheckedCreateWithoutOrder_itemsInput>
  }

  export type Export_OrderUpsertWithoutItemsInput = {
    update: XOR<Export_OrderUpdateWithoutItemsInput, Export_OrderUncheckedUpdateWithoutItemsInput>
    create: XOR<Export_OrderCreateWithoutItemsInput, Export_OrderUncheckedCreateWithoutItemsInput>
    where?: Export_OrderWhereInput
  }

  export type Export_OrderUpdateToOneWithWhereWithoutItemsInput = {
    where?: Export_OrderWhereInput
    data: XOR<Export_OrderUpdateWithoutItemsInput, Export_OrderUncheckedUpdateWithoutItemsInput>
  }

  export type Export_OrderUpdateWithoutItemsInput = {
    Order_ID?: IntFieldUpdateOperationsInput | number
    Order_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    Shipping_Date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Status?: StringFieldUpdateOperationsInput | string
    customer?: CustomerUpdateOneRequiredWithoutOrdersNestedInput
    shipments?: ShipmentUpdateManyWithoutOrderNestedInput
  }

  export type Export_OrderUncheckedUpdateWithoutItemsInput = {
    Order_ID?: IntFieldUpdateOperationsInput | number
    Customer_ID?: IntFieldUpdateOperationsInput | number
    Order_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    Shipping_Date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Status?: StringFieldUpdateOperationsInput | string
    shipments?: ShipmentUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type ProductUpsertWithoutOrder_itemsInput = {
    update: XOR<ProductUpdateWithoutOrder_itemsInput, ProductUncheckedUpdateWithoutOrder_itemsInput>
    create: XOR<ProductCreateWithoutOrder_itemsInput, ProductUncheckedCreateWithoutOrder_itemsInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutOrder_itemsInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutOrder_itemsInput, ProductUncheckedUpdateWithoutOrder_itemsInput>
  }

  export type ProductUpdateWithoutOrder_itemsInput = {
    Product_ID?: IntFieldUpdateOperationsInput | number
    Species?: StringFieldUpdateOperationsInput | string
    Category?: NullableStringFieldUpdateOperationsInput | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    batches?: BatchUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutOrder_itemsInput = {
    Product_ID?: IntFieldUpdateOperationsInput | number
    Species?: StringFieldUpdateOperationsInput | string
    Category?: NullableStringFieldUpdateOperationsInput | string | null
    Description?: NullableStringFieldUpdateOperationsInput | string | null
    batches?: BatchUncheckedUpdateManyWithoutProductNestedInput
  }

  export type Export_OrderCreateWithoutShipmentsInput = {
    Order_ID: number
    Order_Date: Date | string
    Shipping_Date?: Date | string | null
    Status?: string
    customer: CustomerCreateNestedOneWithoutOrdersInput
    items?: Order_ItemCreateNestedManyWithoutOrderInput
  }

  export type Export_OrderUncheckedCreateWithoutShipmentsInput = {
    Order_ID: number
    Customer_ID: number
    Order_Date: Date | string
    Shipping_Date?: Date | string | null
    Status?: string
    items?: Order_ItemUncheckedCreateNestedManyWithoutOrderInput
  }

  export type Export_OrderCreateOrConnectWithoutShipmentsInput = {
    where: Export_OrderWhereUniqueInput
    create: XOR<Export_OrderCreateWithoutShipmentsInput, Export_OrderUncheckedCreateWithoutShipmentsInput>
  }

  export type Export_DocumentCreateWithoutShipmentInput = {
    Document_ID: number
    Document_Type: string
    File_Path?: string | null
    Generated_Date?: Date | string
  }

  export type Export_DocumentUncheckedCreateWithoutShipmentInput = {
    Document_ID: number
    Document_Type: string
    File_Path?: string | null
    Generated_Date?: Date | string
  }

  export type Export_DocumentCreateOrConnectWithoutShipmentInput = {
    where: Export_DocumentWhereUniqueInput
    create: XOR<Export_DocumentCreateWithoutShipmentInput, Export_DocumentUncheckedCreateWithoutShipmentInput>
  }

  export type Export_DocumentCreateManyShipmentInputEnvelope = {
    data: Export_DocumentCreateManyShipmentInput | Export_DocumentCreateManyShipmentInput[]
    skipDuplicates?: boolean
  }

  export type Export_OrderUpsertWithoutShipmentsInput = {
    update: XOR<Export_OrderUpdateWithoutShipmentsInput, Export_OrderUncheckedUpdateWithoutShipmentsInput>
    create: XOR<Export_OrderCreateWithoutShipmentsInput, Export_OrderUncheckedCreateWithoutShipmentsInput>
    where?: Export_OrderWhereInput
  }

  export type Export_OrderUpdateToOneWithWhereWithoutShipmentsInput = {
    where?: Export_OrderWhereInput
    data: XOR<Export_OrderUpdateWithoutShipmentsInput, Export_OrderUncheckedUpdateWithoutShipmentsInput>
  }

  export type Export_OrderUpdateWithoutShipmentsInput = {
    Order_ID?: IntFieldUpdateOperationsInput | number
    Order_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    Shipping_Date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Status?: StringFieldUpdateOperationsInput | string
    customer?: CustomerUpdateOneRequiredWithoutOrdersNestedInput
    items?: Order_ItemUpdateManyWithoutOrderNestedInput
  }

  export type Export_OrderUncheckedUpdateWithoutShipmentsInput = {
    Order_ID?: IntFieldUpdateOperationsInput | number
    Customer_ID?: IntFieldUpdateOperationsInput | number
    Order_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    Shipping_Date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Status?: StringFieldUpdateOperationsInput | string
    items?: Order_ItemUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type Export_DocumentUpsertWithWhereUniqueWithoutShipmentInput = {
    where: Export_DocumentWhereUniqueInput
    update: XOR<Export_DocumentUpdateWithoutShipmentInput, Export_DocumentUncheckedUpdateWithoutShipmentInput>
    create: XOR<Export_DocumentCreateWithoutShipmentInput, Export_DocumentUncheckedCreateWithoutShipmentInput>
  }

  export type Export_DocumentUpdateWithWhereUniqueWithoutShipmentInput = {
    where: Export_DocumentWhereUniqueInput
    data: XOR<Export_DocumentUpdateWithoutShipmentInput, Export_DocumentUncheckedUpdateWithoutShipmentInput>
  }

  export type Export_DocumentUpdateManyWithWhereWithoutShipmentInput = {
    where: Export_DocumentScalarWhereInput
    data: XOR<Export_DocumentUpdateManyMutationInput, Export_DocumentUncheckedUpdateManyWithoutShipmentInput>
  }

  export type Export_DocumentScalarWhereInput = {
    AND?: Export_DocumentScalarWhereInput | Export_DocumentScalarWhereInput[]
    OR?: Export_DocumentScalarWhereInput[]
    NOT?: Export_DocumentScalarWhereInput | Export_DocumentScalarWhereInput[]
    Document_ID?: IntFilter<"Export_Document"> | number
    Shipment_ID?: IntFilter<"Export_Document"> | number
    Document_Type?: StringFilter<"Export_Document"> | string
    File_Path?: StringNullableFilter<"Export_Document"> | string | null
    Generated_Date?: DateTimeFilter<"Export_Document"> | Date | string
  }

  export type ShipmentCreateWithoutDocumentsInput = {
    Shipment_ID: number
    Shipment_Date: Date | string
    Carrier?: string | null
    Vehicle_Number?: string | null
    order: Export_OrderCreateNestedOneWithoutShipmentsInput
  }

  export type ShipmentUncheckedCreateWithoutDocumentsInput = {
    Shipment_ID: number
    Order_ID: number
    Shipment_Date: Date | string
    Carrier?: string | null
    Vehicle_Number?: string | null
  }

  export type ShipmentCreateOrConnectWithoutDocumentsInput = {
    where: ShipmentWhereUniqueInput
    create: XOR<ShipmentCreateWithoutDocumentsInput, ShipmentUncheckedCreateWithoutDocumentsInput>
  }

  export type ShipmentUpsertWithoutDocumentsInput = {
    update: XOR<ShipmentUpdateWithoutDocumentsInput, ShipmentUncheckedUpdateWithoutDocumentsInput>
    create: XOR<ShipmentCreateWithoutDocumentsInput, ShipmentUncheckedCreateWithoutDocumentsInput>
    where?: ShipmentWhereInput
  }

  export type ShipmentUpdateToOneWithWhereWithoutDocumentsInput = {
    where?: ShipmentWhereInput
    data: XOR<ShipmentUpdateWithoutDocumentsInput, ShipmentUncheckedUpdateWithoutDocumentsInput>
  }

  export type ShipmentUpdateWithoutDocumentsInput = {
    Shipment_ID?: IntFieldUpdateOperationsInput | number
    Shipment_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    Carrier?: NullableStringFieldUpdateOperationsInput | string | null
    Vehicle_Number?: NullableStringFieldUpdateOperationsInput | string | null
    order?: Export_OrderUpdateOneRequiredWithoutShipmentsNestedInput
  }

  export type ShipmentUncheckedUpdateWithoutDocumentsInput = {
    Shipment_ID?: IntFieldUpdateOperationsInput | number
    Order_ID?: IntFieldUpdateOperationsInput | number
    Shipment_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    Carrier?: NullableStringFieldUpdateOperationsInput | string | null
    Vehicle_Number?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type UserCreateWithoutRoleInput = {
    User_ID: number
    Full_Name: string
    Email: string
    Password_Hash: string
    qc_inspections?: QC_InspectionCreateNestedManyWithoutInspectorInput
  }

  export type UserUncheckedCreateWithoutRoleInput = {
    User_ID: number
    Full_Name: string
    Email: string
    Password_Hash: string
    qc_inspections?: QC_InspectionUncheckedCreateNestedManyWithoutInspectorInput
  }

  export type UserCreateOrConnectWithoutRoleInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput>
  }

  export type UserCreateManyRoleInputEnvelope = {
    data: UserCreateManyRoleInput | UserCreateManyRoleInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithWhereUniqueWithoutRoleInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutRoleInput, UserUncheckedUpdateWithoutRoleInput>
    create: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput>
  }

  export type UserUpdateWithWhereUniqueWithoutRoleInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutRoleInput, UserUncheckedUpdateWithoutRoleInput>
  }

  export type UserUpdateManyWithWhereWithoutRoleInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutRoleInput>
  }

  export type UserScalarWhereInput = {
    AND?: UserScalarWhereInput | UserScalarWhereInput[]
    OR?: UserScalarWhereInput[]
    NOT?: UserScalarWhereInput | UserScalarWhereInput[]
    User_ID?: IntFilter<"User"> | number
    Full_Name?: StringFilter<"User"> | string
    Role_ID?: IntFilter<"User"> | number
    Email?: StringFilter<"User"> | string
    Password_Hash?: StringFilter<"User"> | string
  }

  export type RoleCreateWithoutUsersInput = {
    Role_ID: number
    Role_Name: string
    Permissions?: string | null
    Created_At?: Date | string
  }

  export type RoleUncheckedCreateWithoutUsersInput = {
    Role_ID: number
    Role_Name: string
    Permissions?: string | null
    Created_At?: Date | string
  }

  export type RoleCreateOrConnectWithoutUsersInput = {
    where: RoleWhereUniqueInput
    create: XOR<RoleCreateWithoutUsersInput, RoleUncheckedCreateWithoutUsersInput>
  }

  export type QC_InspectionCreateWithoutInspectorInput = {
    QC_ID: number
    Moisture?: Decimal | DecimalJsLike | number | string | null
    Temperature?: Decimal | DecimalJsLike | number | string | null
    Grade?: string | null
    Result: string
    Inspection_Date?: Date | string
    batch: BatchCreateNestedOneWithoutQc_inspectionsInput
  }

  export type QC_InspectionUncheckedCreateWithoutInspectorInput = {
    QC_ID: number
    Batch_ID: number
    Moisture?: Decimal | DecimalJsLike | number | string | null
    Temperature?: Decimal | DecimalJsLike | number | string | null
    Grade?: string | null
    Result: string
    Inspection_Date?: Date | string
  }

  export type QC_InspectionCreateOrConnectWithoutInspectorInput = {
    where: QC_InspectionWhereUniqueInput
    create: XOR<QC_InspectionCreateWithoutInspectorInput, QC_InspectionUncheckedCreateWithoutInspectorInput>
  }

  export type QC_InspectionCreateManyInspectorInputEnvelope = {
    data: QC_InspectionCreateManyInspectorInput | QC_InspectionCreateManyInspectorInput[]
    skipDuplicates?: boolean
  }

  export type RoleUpsertWithoutUsersInput = {
    update: XOR<RoleUpdateWithoutUsersInput, RoleUncheckedUpdateWithoutUsersInput>
    create: XOR<RoleCreateWithoutUsersInput, RoleUncheckedCreateWithoutUsersInput>
    where?: RoleWhereInput
  }

  export type RoleUpdateToOneWithWhereWithoutUsersInput = {
    where?: RoleWhereInput
    data: XOR<RoleUpdateWithoutUsersInput, RoleUncheckedUpdateWithoutUsersInput>
  }

  export type RoleUpdateWithoutUsersInput = {
    Role_ID?: IntFieldUpdateOperationsInput | number
    Role_Name?: StringFieldUpdateOperationsInput | string
    Permissions?: NullableStringFieldUpdateOperationsInput | string | null
    Created_At?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RoleUncheckedUpdateWithoutUsersInput = {
    Role_ID?: IntFieldUpdateOperationsInput | number
    Role_Name?: StringFieldUpdateOperationsInput | string
    Permissions?: NullableStringFieldUpdateOperationsInput | string | null
    Created_At?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type QC_InspectionUpsertWithWhereUniqueWithoutInspectorInput = {
    where: QC_InspectionWhereUniqueInput
    update: XOR<QC_InspectionUpdateWithoutInspectorInput, QC_InspectionUncheckedUpdateWithoutInspectorInput>
    create: XOR<QC_InspectionCreateWithoutInspectorInput, QC_InspectionUncheckedCreateWithoutInspectorInput>
  }

  export type QC_InspectionUpdateWithWhereUniqueWithoutInspectorInput = {
    where: QC_InspectionWhereUniqueInput
    data: XOR<QC_InspectionUpdateWithoutInspectorInput, QC_InspectionUncheckedUpdateWithoutInspectorInput>
  }

  export type QC_InspectionUpdateManyWithWhereWithoutInspectorInput = {
    where: QC_InspectionScalarWhereInput
    data: XOR<QC_InspectionUpdateManyMutationInput, QC_InspectionUncheckedUpdateManyWithoutInspectorInput>
  }

  export type BatchCreateManySupplierInput = {
    Batch_ID: number
    Product_ID: number
    Date_Received: Date | string
    Weight: Decimal | DecimalJsLike | number | string
    Status?: string
  }

  export type BatchUpdateWithoutSupplierInput = {
    Batch_ID?: IntFieldUpdateOperationsInput | number
    Date_Received?: DateTimeFieldUpdateOperationsInput | Date | string
    Weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Status?: StringFieldUpdateOperationsInput | string
    product?: ProductUpdateOneRequiredWithoutBatchesNestedInput
    qc_inspections?: QC_InspectionUpdateManyWithoutBatchNestedInput
    inventory?: InventoryUpdateOneWithoutBatchNestedInput
  }

  export type BatchUncheckedUpdateWithoutSupplierInput = {
    Batch_ID?: IntFieldUpdateOperationsInput | number
    Product_ID?: IntFieldUpdateOperationsInput | number
    Date_Received?: DateTimeFieldUpdateOperationsInput | Date | string
    Weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Status?: StringFieldUpdateOperationsInput | string
    qc_inspections?: QC_InspectionUncheckedUpdateManyWithoutBatchNestedInput
    inventory?: InventoryUncheckedUpdateOneWithoutBatchNestedInput
  }

  export type BatchUncheckedUpdateManyWithoutSupplierInput = {
    Batch_ID?: IntFieldUpdateOperationsInput | number
    Product_ID?: IntFieldUpdateOperationsInput | number
    Date_Received?: DateTimeFieldUpdateOperationsInput | Date | string
    Weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Status?: StringFieldUpdateOperationsInput | string
  }

  export type BatchCreateManyProductInput = {
    Batch_ID: number
    Supplier_ID: number
    Date_Received: Date | string
    Weight: Decimal | DecimalJsLike | number | string
    Status?: string
  }

  export type Order_ItemCreateManyProductInput = {
    Order_ID: number
    Quantity: Decimal | DecimalJsLike | number | string
    Price: Decimal | DecimalJsLike | number | string
  }

  export type BatchUpdateWithoutProductInput = {
    Batch_ID?: IntFieldUpdateOperationsInput | number
    Date_Received?: DateTimeFieldUpdateOperationsInput | Date | string
    Weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Status?: StringFieldUpdateOperationsInput | string
    supplier?: SupplierUpdateOneRequiredWithoutBatchesNestedInput
    qc_inspections?: QC_InspectionUpdateManyWithoutBatchNestedInput
    inventory?: InventoryUpdateOneWithoutBatchNestedInput
  }

  export type BatchUncheckedUpdateWithoutProductInput = {
    Batch_ID?: IntFieldUpdateOperationsInput | number
    Supplier_ID?: IntFieldUpdateOperationsInput | number
    Date_Received?: DateTimeFieldUpdateOperationsInput | Date | string
    Weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Status?: StringFieldUpdateOperationsInput | string
    qc_inspections?: QC_InspectionUncheckedUpdateManyWithoutBatchNestedInput
    inventory?: InventoryUncheckedUpdateOneWithoutBatchNestedInput
  }

  export type BatchUncheckedUpdateManyWithoutProductInput = {
    Batch_ID?: IntFieldUpdateOperationsInput | number
    Supplier_ID?: IntFieldUpdateOperationsInput | number
    Date_Received?: DateTimeFieldUpdateOperationsInput | Date | string
    Weight?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Status?: StringFieldUpdateOperationsInput | string
  }

  export type Order_ItemUpdateWithoutProductInput = {
    Quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    order?: Export_OrderUpdateOneRequiredWithoutItemsNestedInput
  }

  export type Order_ItemUncheckedUpdateWithoutProductInput = {
    Order_ID?: IntFieldUpdateOperationsInput | number
    Quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type Order_ItemUncheckedUpdateManyWithoutProductInput = {
    Order_ID?: IntFieldUpdateOperationsInput | number
    Quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type QC_InspectionCreateManyBatchInput = {
    QC_ID: number
    Inspector_ID: number
    Moisture?: Decimal | DecimalJsLike | number | string | null
    Temperature?: Decimal | DecimalJsLike | number | string | null
    Grade?: string | null
    Result: string
    Inspection_Date?: Date | string
  }

  export type QC_InspectionUpdateWithoutBatchInput = {
    QC_ID?: IntFieldUpdateOperationsInput | number
    Moisture?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    Temperature?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    Grade?: NullableStringFieldUpdateOperationsInput | string | null
    Result?: StringFieldUpdateOperationsInput | string
    Inspection_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    inspector?: UserUpdateOneRequiredWithoutQc_inspectionsNestedInput
  }

  export type QC_InspectionUncheckedUpdateWithoutBatchInput = {
    QC_ID?: IntFieldUpdateOperationsInput | number
    Inspector_ID?: IntFieldUpdateOperationsInput | number
    Moisture?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    Temperature?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    Grade?: NullableStringFieldUpdateOperationsInput | string | null
    Result?: StringFieldUpdateOperationsInput | string
    Inspection_Date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type QC_InspectionUncheckedUpdateManyWithoutBatchInput = {
    QC_ID?: IntFieldUpdateOperationsInput | number
    Inspector_ID?: IntFieldUpdateOperationsInput | number
    Moisture?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    Temperature?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    Grade?: NullableStringFieldUpdateOperationsInput | string | null
    Result?: StringFieldUpdateOperationsInput | string
    Inspection_Date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryCreateManyLocationInput = {
    Batch_ID: number
    Available_Quantity?: Decimal | DecimalJsLike | number | string
  }

  export type InventoryUpdateWithoutLocationInput = {
    Available_Quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    batch?: BatchUpdateOneRequiredWithoutInventoryNestedInput
  }

  export type InventoryUncheckedUpdateWithoutLocationInput = {
    Batch_ID?: IntFieldUpdateOperationsInput | number
    Available_Quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type InventoryUncheckedUpdateManyWithoutLocationInput = {
    Batch_ID?: IntFieldUpdateOperationsInput | number
    Available_Quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type Export_OrderCreateManyCustomerInput = {
    Order_ID: number
    Order_Date: Date | string
    Shipping_Date?: Date | string | null
    Status?: string
  }

  export type Export_OrderUpdateWithoutCustomerInput = {
    Order_ID?: IntFieldUpdateOperationsInput | number
    Order_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    Shipping_Date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Status?: StringFieldUpdateOperationsInput | string
    items?: Order_ItemUpdateManyWithoutOrderNestedInput
    shipments?: ShipmentUpdateManyWithoutOrderNestedInput
  }

  export type Export_OrderUncheckedUpdateWithoutCustomerInput = {
    Order_ID?: IntFieldUpdateOperationsInput | number
    Order_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    Shipping_Date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Status?: StringFieldUpdateOperationsInput | string
    items?: Order_ItemUncheckedUpdateManyWithoutOrderNestedInput
    shipments?: ShipmentUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type Export_OrderUncheckedUpdateManyWithoutCustomerInput = {
    Order_ID?: IntFieldUpdateOperationsInput | number
    Order_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    Shipping_Date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    Status?: StringFieldUpdateOperationsInput | string
  }

  export type Order_ItemCreateManyOrderInput = {
    Product_ID: number
    Quantity: Decimal | DecimalJsLike | number | string
    Price: Decimal | DecimalJsLike | number | string
  }

  export type ShipmentCreateManyOrderInput = {
    Shipment_ID: number
    Shipment_Date: Date | string
    Carrier?: string | null
    Vehicle_Number?: string | null
  }

  export type Order_ItemUpdateWithoutOrderInput = {
    Quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    product?: ProductUpdateOneRequiredWithoutOrder_itemsNestedInput
  }

  export type Order_ItemUncheckedUpdateWithoutOrderInput = {
    Product_ID?: IntFieldUpdateOperationsInput | number
    Quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type Order_ItemUncheckedUpdateManyWithoutOrderInput = {
    Product_ID?: IntFieldUpdateOperationsInput | number
    Quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type ShipmentUpdateWithoutOrderInput = {
    Shipment_ID?: IntFieldUpdateOperationsInput | number
    Shipment_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    Carrier?: NullableStringFieldUpdateOperationsInput | string | null
    Vehicle_Number?: NullableStringFieldUpdateOperationsInput | string | null
    documents?: Export_DocumentUpdateManyWithoutShipmentNestedInput
  }

  export type ShipmentUncheckedUpdateWithoutOrderInput = {
    Shipment_ID?: IntFieldUpdateOperationsInput | number
    Shipment_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    Carrier?: NullableStringFieldUpdateOperationsInput | string | null
    Vehicle_Number?: NullableStringFieldUpdateOperationsInput | string | null
    documents?: Export_DocumentUncheckedUpdateManyWithoutShipmentNestedInput
  }

  export type ShipmentUncheckedUpdateManyWithoutOrderInput = {
    Shipment_ID?: IntFieldUpdateOperationsInput | number
    Shipment_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    Carrier?: NullableStringFieldUpdateOperationsInput | string | null
    Vehicle_Number?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type Export_DocumentCreateManyShipmentInput = {
    Document_ID: number
    Document_Type: string
    File_Path?: string | null
    Generated_Date?: Date | string
  }

  export type Export_DocumentUpdateWithoutShipmentInput = {
    Document_ID?: IntFieldUpdateOperationsInput | number
    Document_Type?: StringFieldUpdateOperationsInput | string
    File_Path?: NullableStringFieldUpdateOperationsInput | string | null
    Generated_Date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type Export_DocumentUncheckedUpdateWithoutShipmentInput = {
    Document_ID?: IntFieldUpdateOperationsInput | number
    Document_Type?: StringFieldUpdateOperationsInput | string
    File_Path?: NullableStringFieldUpdateOperationsInput | string | null
    Generated_Date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type Export_DocumentUncheckedUpdateManyWithoutShipmentInput = {
    Document_ID?: IntFieldUpdateOperationsInput | number
    Document_Type?: StringFieldUpdateOperationsInput | string
    File_Path?: NullableStringFieldUpdateOperationsInput | string | null
    Generated_Date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateManyRoleInput = {
    User_ID: number
    Full_Name: string
    Email: string
    Password_Hash: string
  }

  export type UserUpdateWithoutRoleInput = {
    User_ID?: IntFieldUpdateOperationsInput | number
    Full_Name?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Password_Hash?: StringFieldUpdateOperationsInput | string
    qc_inspections?: QC_InspectionUpdateManyWithoutInspectorNestedInput
  }

  export type UserUncheckedUpdateWithoutRoleInput = {
    User_ID?: IntFieldUpdateOperationsInput | number
    Full_Name?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Password_Hash?: StringFieldUpdateOperationsInput | string
    qc_inspections?: QC_InspectionUncheckedUpdateManyWithoutInspectorNestedInput
  }

  export type UserUncheckedUpdateManyWithoutRoleInput = {
    User_ID?: IntFieldUpdateOperationsInput | number
    Full_Name?: StringFieldUpdateOperationsInput | string
    Email?: StringFieldUpdateOperationsInput | string
    Password_Hash?: StringFieldUpdateOperationsInput | string
  }

  export type QC_InspectionCreateManyInspectorInput = {
    QC_ID: number
    Batch_ID: number
    Moisture?: Decimal | DecimalJsLike | number | string | null
    Temperature?: Decimal | DecimalJsLike | number | string | null
    Grade?: string | null
    Result: string
    Inspection_Date?: Date | string
  }

  export type QC_InspectionUpdateWithoutInspectorInput = {
    QC_ID?: IntFieldUpdateOperationsInput | number
    Moisture?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    Temperature?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    Grade?: NullableStringFieldUpdateOperationsInput | string | null
    Result?: StringFieldUpdateOperationsInput | string
    Inspection_Date?: DateTimeFieldUpdateOperationsInput | Date | string
    batch?: BatchUpdateOneRequiredWithoutQc_inspectionsNestedInput
  }

  export type QC_InspectionUncheckedUpdateWithoutInspectorInput = {
    QC_ID?: IntFieldUpdateOperationsInput | number
    Batch_ID?: IntFieldUpdateOperationsInput | number
    Moisture?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    Temperature?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    Grade?: NullableStringFieldUpdateOperationsInput | string | null
    Result?: StringFieldUpdateOperationsInput | string
    Inspection_Date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type QC_InspectionUncheckedUpdateManyWithoutInspectorInput = {
    QC_ID?: IntFieldUpdateOperationsInput | number
    Batch_ID?: IntFieldUpdateOperationsInput | number
    Moisture?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    Temperature?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    Grade?: NullableStringFieldUpdateOperationsInput | string | null
    Result?: StringFieldUpdateOperationsInput | string
    Inspection_Date?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}