import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateDispensingBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    itemCount: {
      displayName: 'ItemCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    packagingCompleted: {
      displayName: 'PackagingCompleted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new dispensing batch linked to a prescription and assigns it to an available robot.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly itemCount: ActionParam.PrimitiveType<'integer'>;

    readonly packagingCompleted: ActionParam.PrimitiveType<'boolean'>;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new dispensing batch linked to a prescription and assigns it to an available robot.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateDispensingBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateDispensingBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new dispensing batch linked to a prescription and assigns it to an available robot.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} itemCount
 * @param {ActionParam.PrimitiveType<"boolean">} packagingCompleted
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateDispensingBatch extends ActionDefinition<initiateDispensingBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateDispensingBatch';
    description: 'Creates a new dispensing batch linked to a prescription and assigns it to an available robot.';
    displayName: 'Initiate Dispensing Batch';
    modifiedEntities: {
      DispensingBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateDispensingBatch.ParamsDefinition;
    rid: 'ri.action.initiate-dispensing-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-dispensing-batch';

    signatures: initiateDispensingBatch.Signatures;
  };
  apiName: 'initiateDispensingBatch';
  type: 'action';
  unsanitizedApiName: 'initiate-dispensing-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateDispensingBatch: initiateDispensingBatch = {
  apiName: 'initiateDispensingBatch',
  type: 'action',
  unsanitizedApiName: 'initiate-dispensing-batch',
  osdkMetadata: $osdkMetadata,
};
