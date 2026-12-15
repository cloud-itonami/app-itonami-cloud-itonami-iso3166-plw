import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileProcurementRegistry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRenewable: {
      displayName: 'IsRenewable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registryEntryId: {
      displayName: 'RegistryEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    vendorClassification: {
      displayName: 'VendorClassification';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Submits a vendor registration to Palau's public-procurement registry on behalf of an operator entity.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRenewable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly registryEntryId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vendorClassification: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a vendor registration to Palau's public-procurement registry on behalf of an operator entity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileProcurementRegistry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileProcurementRegistry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a vendor registration to Palau's public-procurement registry on behalf of an operator entity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiryDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRenewable]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} registryEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vendorClassification
 */
export interface fileProcurementRegistry extends ActionDefinition<fileProcurementRegistry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileProcurementRegistry';
    description: "Submits a vendor registration to Palau's public-procurement registry on behalf of an operator entity.";
    displayName: 'File Procurement Registry Entry';
    modifiedEntities: {
      ProcurementRegistryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: fileProcurementRegistry.ParamsDefinition;
    rid: 'ri.action.file-procurement-registry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-procurement-registry';

    signatures: fileProcurementRegistry.Signatures;
  };
  apiName: 'fileProcurementRegistry';
  type: 'action';
  unsanitizedApiName: 'file-procurement-registry';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileProcurementRegistry: fileProcurementRegistry = {
  apiName: 'fileProcurementRegistry',
  type: 'action',
  unsanitizedApiName: 'file-procurement-registry',
  osdkMetadata: $osdkMetadata,
};
