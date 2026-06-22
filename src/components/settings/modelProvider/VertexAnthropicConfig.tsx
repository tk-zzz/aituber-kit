import { useCallback, useEffect } from 'react'
import settingsStore from '@/features/stores/settings'
import { MultiModalToggle } from './MultiModalToggle'
import { ModelSelector } from './ModelSelector'
import { useAIServiceHandlers } from './hooks/useAIServiceHandlers'
import { getModels, getDefaultModel } from '@/features/constants/aiModels'

interface VertexAnthropicConfigProps {
  vertexAnthropicKey: string
  vertexAnthropicRegion: string
  selectAIModel: string
  customModel: boolean
  enableMultiModal: boolean
}

export const VertexAnthropicConfig = ({
  vertexAnthropicKey,
  vertexAnthropicRegion,
  selectAIModel,
  customModel,
  enableMultiModal,
}: VertexAnthropicConfigProps) => {
  const { updateMultiModalModeForModel } = useAIServiceHandlers()

  // マウント時にモデルが vertex-anthropic 用でなければデフォルトにリセット
  useEffect(() => {
    const validModels = getModels('vertex-anthropic')
    if (!validModels.includes(selectAIModel)) {
      settingsStore.setState({
        selectAIModel: getDefaultModel('vertex-anthropic'),
      })
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const handleModelChange = useCallback(
    (model: string) => {
      settingsStore.setState({ selectAIModel: model })
      updateMultiModalModeForModel('vertex-anthropic', model)
    },
    [updateMultiModalModeForModel]
  )

  const handleMultiModalToggle = useCallback(() => {
    settingsStore.setState({ enableMultiModal: !enableMultiModal })
  }, [enableMultiModal])

  return (
    <>
      <div className="my-6">
        <div className="my-4 text-xl font-bold">GCP Project ID</div>
        <div className="my-2 text-sm text-gray-600">
          Application Default Credentials (ADC) を使用します。 事前に{' '}
          <code>gcloud auth application-default login</code>{' '}
          を実行してください。
        </div>
        <input
          className="text-ellipsis px-4 py-2 w-full sm:w-col-span-2 bg-white hover:bg-white-hover rounded-lg"
          type="text"
          placeholder="your-gcp-project-id"
          value={vertexAnthropicKey}
          onChange={(e) =>
            settingsStore.setState({ vertexAnthropicKey: e.target.value })
          }
        />
      </div>

      <div className="my-6">
        <div className="my-4 text-xl font-bold">Region</div>
        <div className="my-2 text-sm text-gray-600">
          Anthropic モデルが有効化されているリージョン。 例: us-east5,
          europe-west1
        </div>
        <input
          className="text-ellipsis px-4 py-2 w-full sm:w-col-span-2 bg-white hover:bg-white-hover rounded-lg"
          type="text"
          placeholder="us-east5"
          value={vertexAnthropicRegion}
          onChange={(e) =>
            settingsStore.setState({ vertexAnthropicRegion: e.target.value })
          }
        />
      </div>

      <ModelSelector
        aiService="vertex-anthropic"
        selectedModel={selectAIModel}
        customModel={customModel}
        onModelChange={handleModelChange}
        onCustomModelToggle={() =>
          settingsStore.setState({ customModel: !customModel })
        }
      />

      <MultiModalToggle
        enabled={enableMultiModal}
        onToggle={handleMultiModalToggle}
      />
    </>
  )
}
